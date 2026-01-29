import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { useContext, useState, useEffect, useRef } from "react";
import * as Location from "expo-location";
import { ThemeContext } from "../../theme/ThemeContext";
import { SocketContext } from "../../context/SocketContext";
import { wp, hp } from "../../utils/layout";
import { getVendorActiveJob, updateBookingStatus } from "../../api/booking.service";

export default function VendorActiveJobScreen() {
  const { theme } = useContext(ThemeContext);
  const { socket, connected } = useContext(SocketContext);
  
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  
  const locationSubscription = useRef(null);

  useEffect(() => {
    fetchActiveJob();
    return () => stopTracking();
  }, []);

  const fetchActiveJob = async () => {
    try {
      setLoading(true);
      const data = await getVendorActiveJob();
      if (data) {
        setBooking(data);
        setStatus(data.status);
        
        // Auto-join room
        if (socket && connected) {
          socket.emit("join-booking", { bookingId: data._id });
        }

        // Start tracking if job is active
        if (["VENDOR_ASSIGNED", "ON_THE_WAY", "REACHED", "IN_PROGRESS"].includes(data.status)) {
            startTracking(data._id);
        }
      }
    } catch (err) {
      console.log("FETCH ACTIVE JOB ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const startTracking = async (bookingId) => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Location permission is required for live tracking");
      return;
    }

    setIsTracking(true);
    locationSubscription.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 5000,
        distanceInterval: 5,
      },
      (location) => {
        const { latitude, longitude, heading } = location.coords;
        if (socket && connected) {
          socket.emit("vendor-location", {
            bookingId,
            latitude,
            longitude,
            heading,
          });
        }
      }
    );
  };

  const stopTracking = () => {
    if (locationSubscription.current) {
      locationSubscription.current.remove();
      locationSubscription.current = null;
    }
    setIsTracking(false);
  };

  const handleStatusUpdate = async (newStatus) => {
     try {
        await updateBookingStatus(booking._id, newStatus);
        setStatus(newStatus);
        
        // Notify via socket for immediate UI update on user side
        if (socket && connected) {
            socket.emit("update-status", { bookingId: booking._id, status: newStatus });
        }

        if (newStatus === "COMPLETED") {
            stopTracking();
            setBooking(null);
            Alert.alert("Success", "Job completed successfully!");
        }
     } catch (err) {
        console.log("STATUS UPDATE ERROR:", err);
        Alert.alert("Error", "Failed to update status");
     }
  };

  if (loading) return <ActivityIndicator style={{ marginTop: 50 }} color={theme.brand} />;

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.noJobTitle, { color: theme.text }]}>No Active Jobs</Text>
        <Text style={[styles.noJobSubtitle, { color: theme.subtitle }]}>
          When you accept a job, it will appear here for tracking.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.serviceTitle, { color: theme.text }]}>{booking.service?.title}</Text>
        <Text style={[styles.price, { color: theme.brand }]}>₹{booking.price}</Text>
        
        <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{status.replace(/_/g, ' ')}</Text>
        </View>

        <View style={styles.divider} />

        {status === "VENDOR_ASSIGNED" && (
            <TouchableOpacity 
                style={[styles.btn, { backgroundColor: theme.brand }]}
                onPress={() => handleStatusUpdate("ON_THE_WAY")}
            >
                <Text style={styles.btnText}>Start Journey</Text>
            </TouchableOpacity>
        )}

        {status === "ON_THE_WAY" && (
            <TouchableOpacity 
                style={[styles.btn, { backgroundColor: theme.brand }]}
                onPress={() => handleStatusUpdate("REACHED")}
            >
                <Text style={styles.btnText}>I have Reached</Text>
            </TouchableOpacity>
        )}

        {status === "REACHED" && (
            <TouchableOpacity 
                style={[styles.btn, { backgroundColor: theme.brand }]}
                onPress={() => handleStatusUpdate("IN_PROGRESS")}
            >
                <Text style={styles.btnText}>Start Work</Text>
            </TouchableOpacity>
        )}

        {status === "IN_PROGRESS" && (
            <TouchableOpacity 
                style={[styles.btn, { backgroundColor: theme.success || '#5DB075' }]}
                onPress={() => handleStatusUpdate("COMPLETED")}
            >
                <Text style={styles.btnText}>Finish Work</Text>
            </TouchableOpacity>
        )}
      </View>
      
      {isTracking && (
          <View style={styles.trackingIndicator}>
              <View style={styles.pulse} />
              <Text style={styles.trackingText}>Live Tracking Active</Text>
          </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(20),
    paddingTop: hp(60),
  },
  noJobTitle: {
    fontSize: wp(20),
    fontWeight: "700",
    textAlign: "center",
    marginTop: hp(100),
  },
  noJobSubtitle: {
    fontSize: wp(14),
    textAlign: "center",
    marginTop: hp(10),
  },
  card: {
      padding: wp(20),
      borderRadius: 20,
      borderWidth: 1,
      elevation: 4,
  },
  serviceTitle: {
    fontSize: wp(18),
    fontWeight: "700",
  },
  price: {
    fontSize: wp(16),
    fontWeight: "600",
    marginTop: 4,
  },
  statusBadge: {
      backgroundColor: '#f3f4f6',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
      alignSelf: 'flex-start',
      marginTop: 12,
  },
  statusText: {
      fontSize: wp(12),
      fontWeight: '600',
      color: '#4b5563',
  },
  divider: {
      height: 1,
      backgroundColor: '#e5e7eb',
      marginVertical: hp(20),
  },
  btn: {
    height: hp(48),
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: wp(15),
  },
  trackingIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: hp(20),
      gap: 8,
  },
  pulse: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#ef4444',
  },
  trackingText: {
      fontSize: wp(13),
      color: '#ef4444',
      fontWeight: '600',
  }
});

