import React, { useEffect, useRef, useState, useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MapView, { Marker, Polyline } from "react-native-maps";
import { ThemeContext } from "../../theme/ThemeContext";
import { SocketContext } from "../../context/SocketContext";
import { wp, hp } from "../../utils/layout";
import { getRoute } from "../../utils/getRoute";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { fetchBookingDetails, updateBookingStatus } from "../../api/booking.service";

const GOOGLE_KEY = "AIzaSyAzL9yluZtHumEfV9xo4e4isV2JyfTXWNI";

export default function VendorTrackingScreen({ route, navigation }) {
  const { bookingId } = route.params;
  const { theme } = useContext(ThemeContext);
  const { socket, connected } = useContext(SocketContext);
  const insets = useSafeAreaInsets();
  
  const mapRef = useRef(null);
  const [userLoc, setUserLoc] = useState(null);
  const [vendorLoc, setVendorLoc] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [eta, setEta] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (socket && connected) {
      socket.emit("join-booking", { bookingId });

      socket.on("status-changed", (data) => {
        setStatus(data.status);
      });
    }

    loadBooking();

    // 📍 Track Vendor's own location
    let subscription;
    (async () => {
      const { status: authStatus } = await Location.requestForegroundPermissionsAsync();
      if (authStatus !== "granted") return;

      // 🔥 Get initial location immediately to avoid Bangalore default
      const initialLoc = await Location.getCurrentPositionAsync({});
      const startLoc = {
        latitude: initialLoc.coords.latitude,
        longitude: initialLoc.coords.longitude,
      };
      setVendorLoc(startLoc);
      
      // Initial map animation
      mapRef.current?.animateToRegion({
        ...startLoc,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (loc) => {
          const newPos = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            heading: loc.coords.heading,
          };
          setVendorLoc(newPos);

          // 📡 Broadcast to user! (THE PIPELINE)
          if (socket && connected) {
            socket.emit("vendor-location", {
              bookingId,
              ...newPos
            });
          }
        },
      );
    })();

    return () => {
      if (socket) {
        socket.off("status-changed");
      }
      subscription?.remove();
    };
  }, [socket, connected, bookingId]);

  // 🏁 Work Completion Redirect
  useEffect(() => {
    if (status === "COMPLETED") {
      console.log("🏁 Work finished! Navigating to details...");
      setTimeout(() => {
        navigation.replace("VendorJobDetailsScreen", { bookingId });
      }, 1200);
    }
  }, [status]);

  const loadBooking = async () => {
    try {
      const booking = await fetchBookingDetails(bookingId);
      setStatus(booking.status);
      
      if (booking.location?.coordinates) {
        const uLoc = {
          latitude: booking.location.coordinates[1],
          longitude: booking.location.coordinates[0]
        };
        setUserLoc(uLoc);
      }
    } catch (err) {
      console.log("Load booking error:", err);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      await updateBookingStatus(bookingId, newStatus);
      setStatus(newStatus);
      
      // Notify user via socket for instant UI update
      if (socket && connected) {
        socket.emit("update-status", { bookingId, status: newStatus });
      }
    } catch (err) {
      console.log("Status update error:", err);
    }
  };

  // 🗺️ Calculate route 
  useEffect(() => {
    if (!userLoc || !vendorLoc) return;

    (async () => {
      try {
        const data = await getRoute(vendorLoc, userLoc, GOOGLE_KEY);
        if (!data) {
          console.log("⚠️ No route data for vendor");
          return;
        }

        console.log(`🛣️ Route calculated: ${data.coords.length} points`);
        setRouteCoords(data.coords);
        setEta(data.duration);
        
        // Auto fit map on first load or when route changes significantly
        if (data.coords.length > 0) {
          console.log("🗺️ Fitting vendor map to route...");
          mapRef.current?.fitToCoordinates(data.coords, {
            edgePadding: { top: 100, right: 60, bottom: 200, left: 60 },
            animated: true,
          });
        }
      } catch (err) {
        console.log("Route calc error:", err);
      }
    })();
  }, [userLoc?.latitude, userLoc?.longitude, vendorLoc?.latitude, vendorLoc?.longitude, status]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: vendorLoc?.latitude || 12.9716,
          longitude: vendorLoc?.longitude || 77.5946,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Route (Pipeline) */}
        {routeCoords.length > 0 && (
          <Polyline
            coordinates={routeCoords}
            strokeWidth={4}
            strokeColor={theme.brand}
          />
        )}

        {/* User Location (Destination) */}
        {userLoc && (
          <Marker coordinate={userLoc} title="Customer Location">
            <View style={styles.userMarkerWrapper}>
               <View style={styles.userPulse} />
               <View style={styles.userMarker}>
                  <Ionicons name="person" size={14} color="#fff" />
               </View>
            </View>
          </Marker>
        )}

        {/* Vendor Location (Source) */}
        {vendorLoc && (
          <Marker coordinate={vendorLoc} title="You">
            <View style={styles.vendorMarker}>
              <Ionicons name="construct" size={14} color="#fff" />
            </View>
          </Marker>
        )}
      </MapView>

      <StatusBar barStyle="dark-content" />
      {/* Header */}
      <View style={[styles.header, { top: insets.top + hp(12) }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
           <Text style={styles.headerTitle}>Customer Destination</Text>
           <Text style={styles.headerSubtitle}>{eta ? `${eta} to destination` : 'Calculating...'}</Text>
        </View>
      </View>

      {/* Bottom Info */}
      <View style={[styles.bottomCard, { backgroundColor: theme.card, bottom: insets.bottom + hp(14) }]}>
         <View style={styles.topRow}>
            <Text style={[styles.status, { color: theme.brand }]}>{status.replace(/_/g, " ")}</Text>
            <View style={styles.etaBadge}>
               <Ionicons name="time" size={14} color={theme.brand} />
               <Text style={[styles.etaText, { color: theme.brand }]}>{eta || '-- min'}</Text>
            </View>
         </View>

         <View style={styles.actionRow}>
            {status === "VENDOR_ASSIGNED" && (
               <TouchableOpacity 
                 style={[styles.mainActionBtn, { backgroundColor: theme.brand }]}
                 onPress={() => handleStatusUpdate("ON_THE_WAY")}
               >
                  <Text style={styles.actionText}>I'm On The Way</Text>
               </TouchableOpacity>
            )}

            {status === "ON_THE_WAY" && (
               <TouchableOpacity 
                 style={[styles.mainActionBtn, { backgroundColor: theme.brand }]}
                 onPress={() => handleStatusUpdate("REACHED")}
               >
                  <Text style={styles.actionText}>I have Arrived</Text>
               </TouchableOpacity>
            )}

            {status === "REACHED" && (
               <TouchableOpacity 
                 style={[styles.mainActionBtn, { backgroundColor: "#FF9800" }]}
                 onPress={() => handleStatusUpdate("IN_PROGRESS")}
               >
                  <Text style={styles.actionText}>Start Work</Text>
               </TouchableOpacity>
            )}

            {status === "IN_PROGRESS" && (
               <TouchableOpacity 
                 style={[styles.mainActionBtn, { backgroundColor: "#4CAF50" }]}
                 onPress={() => handleStatusUpdate("COMPLETED")}
               >
                  <Text style={styles.actionText}>Finish Work</Text>
               </TouchableOpacity>
            )}
         </View>
         
         <Text style={[styles.hint, { color: theme.subtitle }]}>
           {status === "COMPLETED" ? "Job finished! Redirecting..." : "Keep the app open for live tracking."}
         </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    position: "absolute",
    top: hp(50),
    left: wp(20),
    right: wp(20),
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: wp(12),
    borderRadius: 15,
    elevation: 4,
  },
  headerInfo: { flex: 1 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: wp(14), fontWeight: "700" },
  headerSubtitle: { fontSize: wp(12), color: "#666" },
  userMarkerWrapper: { alignItems: 'center', justifyContent: 'center' },
  userPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(229,57,53,0.3)',
  },
  userMarker: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#E53935",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  vendorMarker: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#5DB075",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  bottomCard: {
    position: "absolute",
    bottom: hp(40),
    left: wp(20),
    right: wp(20),
    padding: wp(20),
    borderRadius: 20,
    elevation: 10,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: hp(15) },
  status: { fontSize: wp(18), fontWeight: "800", textTransform: 'capitalize' },
  etaBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(93,176,117,0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  etaText: { fontSize: wp(12), fontWeight: '700' },
  actionRow: { marginBottom: hp(10) },
  mainActionBtn: { height: hp(50), borderRadius: 15, alignItems: 'center', justifyContent: 'center', elevation: 2 },
  actionBtn: { paddingHorizontal: wp(16), paddingVertical: hp(8), borderRadius: 10 },
  actionText: { color: '#fff', fontWeight: 'bold', fontSize: wp(14) },
  hint: { fontSize: wp(12), textAlign: 'center', opacity: 0.8 }
});
