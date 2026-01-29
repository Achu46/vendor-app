import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { getBookingById, acceptBooking } from "../../api/booking.service";
import { SocketContext } from "../../context/SocketContext";

export default function VendorJobDetailsScreen({ route, navigation }) {
  const { bookingId } = route.params;
  const { theme } = useContext(ThemeContext);
  const { socket, connected } = useContext(SocketContext);

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    fetchBooking();

    if (socket && connected) {
      socket.emit("join-booking", { bookingId });

      socket.on("payment-received", () => {
        setIsPaid(true);
        setTimeout(() => {
            navigation.navigate("VendorTabs"); 
        }, 3000);
      });
    }

    return () => {
      if (socket) socket.off("payment-received");
    };
  }, [socket, connected]);

  const fetchBooking = async () => {
    try {
      const data = await getBookingById(bookingId);
      setBooking(data);
      if (data.status === "PAID") setIsPaid(true);
    } catch (err) {
      console.log("FETCH BOOKING ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    try {
      await acceptBooking(booking._id);
      navigation.replace("VendorTracking", { bookingId: booking._id });
    } catch (err) {
      console.log("ACCEPT BOOKING ERROR:", err.response?.data?.message || err.message);
      alert("Search failed or job already taken: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.brand} />
      </View>
    );
  }

  if (!booking) return null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" />
      
      {/* HEADER OVERLAY */}
      <View style={styles.headerOverlay}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* MAP SECTION */}
        <View style={styles.mapContainer}>
          <Image
            source={{
              uri: `https://maps.googleapis.com/maps/api/staticmap?zoom=14&size=600x400`,
            }}
            style={styles.map}
          />
          <View style={[styles.mapOverlay, { backgroundColor: theme.mode === "dark" ? "rgba(11, 15, 26, 0.4)" : "rgba(255, 255, 255, 0.1)" }]} />
        </View>

        <View style={[styles.content, { backgroundColor: theme.background }]}>
          {/* SERVICE PRIMARY INFO */}
          <View style={styles.mainInfo}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: theme.text }]}>{booking.service?.title}</Text>
              <Text style={[styles.category, { color: theme.subtitle }]}>Home Maintenance</Text>
            </View>
            <View style={[styles.priceTag, { backgroundColor: theme.surface }]}>
              <Text style={[styles.price, { color: theme.brand }]}>₹{booking.price}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {/* CUSTOMER SECTION */}
          <Text style={[styles.sectionLabel, { color: theme.subtitle }]}>CUSTOMER DETAILS</Text>
          <View style={[styles.detailCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Image 
              source={{ uri: "https://i.pravatar.cc/100?img=3" }} 
              style={styles.customerAvatar} 
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.customerName, { color: theme.text }]}>{booking.user?.name || "Customer"}</Text>
              <Text style={[styles.customerPhone, { color: theme.subtitle }]}>{booking.user?.phone || "+91 9876543210"}</Text>
            </View>
            <TouchableOpacity style={[styles.callBtn, { backgroundColor: theme.surface }]}>
              <Ionicons name="call" size={20} color={theme.brand} />
            </TouchableOpacity>
          </View>

          {/* JOB SPECIFICS */}
          <Text style={[styles.sectionLabel, { color: theme.subtitle }]}>JOB SPECIFICS</Text>
          <View style={[styles.infoGrid, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <InfoItem 
              icon="calendar-outline" 
              label="Date" 
              value={new Date(booking.createdAt).toLocaleDateString()} 
            />
            <View style={[styles.gridDivider, { backgroundColor: theme.border }]} />
            <InfoItem 
              icon="time-outline" 
              label="Requested Time" 
              value={new Date(booking.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} 
            />
             <View style={[styles.gridDivider, { backgroundColor: theme.border }]} />
            <InfoItem 
              icon="location-outline" 
              label="Service Address" 
              value={booking.address || "Address not provided"} 
              isLast
            />
          </View>

          {/* PAYMENT STATUS */}
          <View style={[
            styles.paymentAlert, 
            { 
              backgroundColor: isPaid 
                ? (theme.mode === "dark" ? "#064E3B" : "#D1FAE5") 
                : (theme.mode === "dark" ? "#453311" : "#FFFBEB"),
              borderColor: isPaid ? "#10B981" : "#F59E0B"
            }
          ]}>
            <Ionicons 
              name={isPaid ? "checkmark-circle" : "alert-circle-outline"} 
              size={24} 
              color={isPaid ? "#10B981" : "#F59E0B"} 
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.paymentTitle, { color: isPaid ? (theme.mode === "dark" ? "#34D399" : "#065F46") : (theme.mode === "dark" ? "#FBBF24" : "#92400E") }]}>
                {isPaid ? "Job Paid" : "Payment Pending"}
              </Text>
              <Text style={[styles.paymentDesc, { color: isPaid ? "#10B981" : "#B45309" }]}>
                {isPaid ? "The customer has completed the payment." : "The customer will pay upon completion."}
              </Text>
            </View>
          </View>

          {/* ACTIONS */}
          <View style={styles.actions}>
            {!isPaid && booking.status !== "COMPLETED" && (
              <>
                <TouchableOpacity
                  style={[styles.btnSecondary, { borderColor: theme.border }]}
                  onPress={() => navigation.goBack()}
                >
                  <Text style={[styles.btnSecondaryText, { color: theme.text }]}>Reject</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.btnPrimary, { backgroundColor: theme.brand }]}
                  onPress={handleAccept}
                >
                  <Text style={styles.btnPrimaryText}>Accept Job</Text>
                  <Ionicons name="sparkles" size={18} color="#fff" />
                </TouchableOpacity>
              </>
            )}

            {isPaid && (
              <TouchableOpacity
                style={[styles.btnPrimary, { backgroundColor: theme.brand, width: '100%' }]}
                onPress={() => navigation.navigate("VendorTabs")}
              >
                <Text style={styles.btnPrimaryText}>Return Home</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoItem({ icon, label, value, isLast }) {
  const { theme } = useContext(ThemeContext);
  return (
    <View style={styles.gridItem}>
      <View style={[styles.gridIcon, { backgroundColor: theme.surface }]}>
        <Ionicons name={icon} size={20} color={theme.brand} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.gridLabel, { color: theme.subtitle }]}>{label}</Text>
        <Text style={[styles.gridValue, { color: theme.text }]}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  headerOverlay: {
    position: "absolute",
    top: hp(50),
    left: wp(20),
    zIndex: 10,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  mapContainer: {
    height: hp(320),
    width: '100%',
  },
  map: {
    width: "100%",
    height: "100%",
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    marginTop: -hp(30),
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: wp(24),
  },
  mainInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(20),
  },
  title: {
    fontSize: wp(24),
    fontWeight: "800",
  },
  category: {
    fontSize: wp(14),
    fontWeight: "600",
    marginTop: 4,
  },
  priceTag: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },
  price: {
    fontSize: wp(20),
    fontWeight: "800",
  },
  divider: {
    height: 1,
    width: '100%',
    marginBottom: hp(24),
  },
  sectionLabel: {
    fontSize: wp(12),
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: hp(12),
  },
  detailCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp(16),
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: hp(24),
  },
  customerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: wp(16),
  },
  customerName: {
    fontSize: wp(16),
    fontWeight: "700",
  },
  customerPhone: {
    fontSize: wp(13),
    marginTop: 2,
  },
  callBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  infoGrid: {
    borderRadius: 24,
    borderWidth: 1,
    padding: wp(12),
    marginBottom: hp(24),
  },
  gridItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp(12),
    gap: 16,
  },
  gridIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  gridLabel: {
    fontSize: wp(11),
    fontWeight: "600",
    textTransform: "uppercase",
  },
  gridValue: {
    fontSize: wp(14),
    fontWeight: "700",
    marginTop: 2,
  },
  gridDivider: {
    height: 1,
    width: '100%',
  },
  paymentAlert: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: wp(16),
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: hp(30),
  },
  paymentTitle: {
    fontSize: wp(15),
    fontWeight: "800",
  },
  paymentDesc: {
    fontSize: wp(12),
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    gap: 14,
    marginBottom: hp(20),
  },
  btnPrimary: {
    flex: 2,
    height: hp(56),
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  btnPrimaryText: {
    color: "#fff",
    fontSize: wp(16),
    fontWeight: "700",
  },
  btnSecondary: {
    flex: 1,
    height: hp(56),
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  btnSecondaryText: {
    fontSize: wp(15),
    fontWeight: "700",
  },
});
