import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StatusBar,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SocketContext } from "../../context/SocketContext";
import { getVendorBookings } from "../../api/booking.service";

export default function VendorJobRequestsScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { socket, connected } = useContext(SocketContext);

  useEffect(() => {
    fetchRequests();

    if (socket && connected) {
      socket.on("new-booking", (data) => {
        fetchRequests();
      });
    }

    return () => {
      if (socket) {
        socket.off("new-booking");
      }
    };
  }, [socket, connected]);

  const fetchRequests = async () => {
    try {
      const data = await getVendorBookings();
      // Filter only pending requests if needed, but usually vendor sees assigned ones too
      setRequests(data);
    } catch (err) {
      console.log("FETCH JOB REQUEST ERROR:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchRequests();
  };

  const renderRequestItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.card,
        { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }
      ]}
      onPress={() =>
        navigation.navigate("VendorJobDetailsScreen", {
          bookingId: item._id,
        })
      }
    >
      {/* STATUS TAG */}
      <View style={[styles.statusTag, { backgroundColor: theme.surface }]}>
        <View style={[styles.statusDot, { backgroundColor: theme.brand }]} />
        <Text style={[styles.statusText, { color: theme.brand }]}>{item.status.replace(/_/g, " ")}</Text>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.leftContent}>
          <View style={[styles.serviceIconBox, { backgroundColor: theme.surface }]}>
            <MaterialCommunityIcons name="toolbox-outline" size={24} color={theme.brand} />
          </View>
        </View>

        <View style={styles.midContent}>
          <Text style={[styles.serviceTitle, { color: theme.text }]} numberOfLines={1}>
            {item.service?.title || "Home Service"}
          </Text>
          <View style={styles.customerRow}>
            <Ionicons name="person-circle-outline" size={16} color={theme.subtitle} />
            <Text style={[styles.customerName, { color: theme.subtitle }]}>
              {item.user?.name || "Customer"}
            </Text>
          </View>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={theme.subtitle} />
            <Text style={[styles.locationText, { color: theme.subtitle }]} numberOfLines={1}>
              {item.address || "Service Location"}
            </Text>
          </View>
        </View>

        <View style={styles.rightContent}>
          <Text style={[styles.priceText, { color: theme.text }]}>₹{item.price}</Text>
          <Text style={[styles.dateText, { color: theme.subtitle }]}>
            {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </Text>
        </View>
      </View>

      <View style={[styles.cardFooter, { borderTopColor: theme.border }]}>
        <View style={styles.timeTag}>
          <Ionicons name="time-outline" size={14} color={theme.subtitle} />
          <Text style={[styles.timeText, { color: theme.subtitle }]}>
             {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <TouchableOpacity 
          style={[styles.actionBtn, { backgroundColor: theme.brand }]}
          onPress={() => navigation.navigate("VendorJobDetailsScreen", { bookingId: item._id })}
        >
          <Text style={styles.actionBtnText}>Accept Job</Text>
          <Ionicons name="chevron-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      
      {/* HEADER */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.backBtn, { backgroundColor: theme.surface }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>New Requests</Text>
        <TouchableOpacity 
          style={[styles.backBtn, { backgroundColor: theme.surface }]}
          onPress={onRefresh}
        >
          <Ionicons name="refresh" size={20} color={theme.brand} />
        </TouchableOpacity>
      </View>

      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.brand} />
          <Text style={[styles.loadingText, { color: theme.subtitle }]}>Fetching new jobs...</Text>
        </View>
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item._id}
          renderItem={renderRequestItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.brand} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={[styles.emptyIconBox, { backgroundColor: theme.surface }]}>
                <Ionicons name="document-text-outline" size={60} color={theme.subtitle} />
              </View>
              <Text style={[styles.emptyTitle, { color: theme.text }]}>No Jobs Found</Text>
              <Text style={[styles.emptySubtitle, { color: theme.subtitle }]}>
                New job requests from customers in your area will appear here.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp(20),
    paddingVertical: hp(12),
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: wp(18),
    fontWeight: "800",
  },
  list: {
    padding: wp(20),
    paddingBottom: hp(40),
  },
  card: {
    borderRadius: 24,
    marginBottom: hp(20),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    overflow: "hidden",
  },
  statusTag: {
    position: "absolute",
    top: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    zIndex: 1,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: wp(10),
    fontWeight: "800",
    textTransform: "uppercase",
  },
  cardContent: {
    flexDirection: "row",
    padding: wp(20),
    paddingTop: hp(45), // Space for status tag
  },
  leftContent: {
    marginRight: wp(16),
  },
  serviceIconBox: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  midContent: {
    flex: 1,
    justifyContent: "center",
  },
  serviceTitle: {
    fontSize: wp(17),
    fontWeight: "700",
    marginBottom: 4,
  },
  customerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
  },
  customerName: {
    fontSize: wp(13),
    fontWeight: "600",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: wp(12),
    maxWidth: wp(150),
  },
  rightContent: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  priceText: {
    fontSize: wp(18),
    fontWeight: "800",
  },
  dateText: {
    fontSize: wp(11),
    fontWeight: "600",
    marginTop: 2,
  },
  cardFooter: {
    padding: wp(16),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
  },
  timeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  timeText: {
    fontSize: wp(12),
    fontWeight: "600",
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    gap: 8,
  },
  actionBtnText: {
    color: "#fff",
    fontSize: wp(13),
    fontWeight: "700",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: wp(14),
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: hp(100),
  },
  emptyIconBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp(24),
  },
  emptyTitle: {
    fontSize: wp(20),
    fontWeight: "800",
    marginBottom: hp(8),
  },
  emptySubtitle: {
    fontSize: wp(14),
    textAlign: "center",
    paddingHorizontal: wp(50),
    lineHeight: 20,
  },
});
