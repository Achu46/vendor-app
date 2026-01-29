import { View, ScrollView, StyleSheet, RefreshControl, FlatList, Text, StatusBar, TouchableOpacity, ImageBackground, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useState, useCallback } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";

import Header from "../../components/home/Header";
import JobCard from "../../components/home/JobCard";
import { AuthContext } from "../../context/AuthContext";
import { getVendorBookings, getVendorActiveJob } from "../../api/booking.service";
import { NotificationContext } from "../../context/NotificationContext";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { getVendorReviews } from "../../api/review.service";

export default function VendorHomeScreen() {
  const { theme } = useContext(ThemeContext);
  const { vendor } = useContext(AuthContext);

  const navigation = useNavigation();
  const [activeJob, setActiveJob] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const { unreadCount, availableJobsCount } = useContext(NotificationContext);

  useFocusEffect(
    useCallback(() => {
      onRefresh();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      fetchRequests(),
      fetchActiveJob(),
      fetchReviews()
    ]);
    setRefreshing(false);
  };

  const fetchReviews = async () => {
    try {
      if (vendor?._id) {
        const data = await getVendorReviews(vendor._id);
        setReviews(data);
      }
    } catch (err) {
      console.log("FETCH REVIEWS ERROR:", err);
    }
  };

  const fetchActiveJob = async () => {
    try {
      const job = await getVendorActiveJob();
      setActiveJob(job);
    } catch (err) {
      console.log("FETCH ACTIVE JOB ERROR:", err);
    }
  };

  const fetchRequests = async () => {
    try {
      const data = await getVendorBookings();
      const active = data.find((b) =>
        ["VENDOR_ASSIGNED", "ON_THE_WAY", "IN_PROGRESS", "REACHED"].includes(b.status),
      );
      setActiveJob(active || null);
    } catch (err) {
      console.log("FETCH REQUEST ERROR:", err);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      
      {/* TOP DECORATION */}
      <View style={[styles.topBg, { backgroundColor: theme.brand }]} />
      
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
        }
      >
        <View style={styles.headerContainer}>
          <Header isOverBrand />
        </View>

        {/* STATS TILES */}
        <View style={styles.statsContainer}>
          <View style={[styles.statsCard, { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }]}>
            <StatItem icon="star" value={vendor?.rating || "5.0"} label="Rating" color="#F59E0B" />
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <StatItem icon="briefcase" value={vendor?.totalJobs || "0"} label="Jobs" color={theme.brand} />
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <StatItem icon="wallet" value={`₹${vendor?.balance || 0}`} label="Balance" color="#3B82F6" />
          </View>
        </View>

        {/* MAIN ACTION / PROMO */}
        <View style={styles.promoSection}>
            <TouchableOpacity 
                activeOpacity={0.9}
                style={[styles.mainPromo, { backgroundColor: theme.brand }]}
                onPress={() => navigation.navigate("Requests")}
            >
                <View style={styles.promoTextContent}>
                    <Text style={styles.promoTitle}>
                        {availableJobsCount > 0 ? "New Work Available!" : "Looking for Jobs?"}
                    </Text>
                    <Text style={styles.promoSubtitle}>
                        {availableJobsCount > 0 
                            ? `Accept ${availableJobsCount} pending job requests` 
                            : "Keep your app online to receive jobs"}
                    </Text>
                    {availableJobsCount > 0 && (
                        <View style={styles.promoBadge}>
                            <Text style={styles.promoBadgeText}>View Requests</Text>
                            <Ionicons name="arrow-forward" size={14} color={theme.brand} />
                        </View>
                    )}
                </View>
                <View style={styles.promoIconBox}>
                    <MaterialCommunityIcons name="lightning-bolt" size={40} color="#fff" style={{ opacity: 0.8 }} />
                </View>
            </TouchableOpacity>
        </View>

        {/* ACTIVE ASSIGNMENT */}
        {activeJob && (
          <View style={styles.section}>
             <View style={styles.sectionHeader}>
               <Text style={[styles.sectionTitle, { color: theme.text }]}>In Progress</Text>
               <TouchableOpacity onPress={() => navigation.navigate("VendorTracking", { bookingId: activeJob._id })}>
                 <Text style={[styles.viewAll, { color: theme.brand }]}>Tracking</Text>
               </TouchableOpacity>
             </View>
             <TouchableOpacity 
                activeOpacity={0.9}
                style={[styles.activeJobCard, { backgroundColor: theme.card, borderColor: theme.border }]}
                onPress={() => navigation.navigate("VendorTracking", { bookingId: activeJob._id })}
             >
                <View style={[styles.activeJobIcon, { backgroundColor: theme.surface }]}>
                    <MaterialCommunityIcons name="tools" size={24} color={theme.brand} />
                </View>
                <View style={styles.activeJobInfo}>
                    <Text style={[styles.activeJobTitle, { color: theme.text }]}>{activeJob.service.title}</Text>
                    <View style={styles.statusRow}>
                        <View style={[styles.statusPoint, { backgroundColor: "#10B981" }]} />
                        <Text style={[styles.statusText, { color: theme.subtitle }]}>{activeJob.status.replace(/_/g, " ")}</Text>
                    </View>
                </View>
                <View style={styles.activeJobPrice}>
                    <Text style={[styles.priceValue, { color: theme.brand }]}>₹{activeJob.price}</Text>
                    <Ionicons name="chevron-forward" size={18} color={theme.subtitle} />
                </View>
             </TouchableOpacity>
          </View>
        )}

        {/* REVIEWS */}
        {reviews.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Service Reputation</Text>
            <FlatList
              horizontal
              data={reviews}
              keyExtractor={(item) => item._id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.reviewsList}
              renderItem={({ item }) => (
                <View style={[styles.reviewCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.stars}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Ionicons
                          key={s}
                          name={s <= item.rating ? "star" : "star-outline"}
                          size={12}
                          color="#F59E0B"
                        />
                      ))}
                    </View>
                    <Text style={[styles.reviewDate, { color: theme.subtitle }]}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                  </View>
                  <Text style={[styles.reviewText, { color: theme.text }]} numberOfLines={3}>"{item.comment}"</Text>
                  <View style={[styles.reviewDivider, { backgroundColor: theme.border }]} />
                  <View style={styles.reviewerRow}>
                    <View style={[styles.initialCircle, { backgroundColor: theme.surface }]}>
                        <Text style={[styles.initialText, { color: theme.brand }]}>{item.user?.name?.charAt(0) || "U"}</Text>
                    </View>
                    <Text style={[styles.reviewerName, { color: theme.subtitle }]}>{item.user?.name || "Customer"}</Text>
                  </View>
                </View>
              )}
            />
          </View>
        )}

        {/* PORTFOLIO / SERVICES */}
        {vendor?.services?.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>My Offerings</Text>
            <View style={styles.servicesGrid}>
              {vendor.services.map((service) => (
                <View key={service._id} style={[styles.serviceChip, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={[styles.serviceIcon, { backgroundColor: theme.surface }]}>
                    <Ionicons name="construct" size={16} color={theme.brand} />
                  </View>
                  <Text style={[styles.serviceLabel, { color: theme.text }]} numberOfLines={1}>{service.title}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const StatItem = ({ icon, value, label, color }) => {
    const { theme } = useContext(ThemeContext);
    return (
        <View style={styles.statItem}>
            <Ionicons name={icon} size={18} color={color} />
            <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
            <Text style={[styles.statLabel, { color: theme.subtitle }]}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBg: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: hp(180),
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  container: {
    paddingBottom: hp(40),
  },
  headerContainer: {
    paddingBottom: hp(10),
  },
  statsContainer: {
    paddingHorizontal: wp(20),
    marginTop: hp(10),
  },
  statsCard: {
    flexDirection: "row",
    padding: wp(20),
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 8,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: wp(18),
    fontWeight: "800",
    marginTop: 4,
  },
  statLabel: {
    fontSize: wp(10),
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: "100%",
    opacity: 0.5,
  },
  promoSection: {
    paddingHorizontal: wp(20),
    marginTop: hp(24),
  },
  mainPromo: {
    borderRadius: 24,
    padding: wp(20),
    flexDirection: "row",
    alignItems: "center",
    elevation: 4,
  },
  promoTextContent: {
    flex: 1,
  },
  promoTitle: {
    color: "#fff",
    fontSize: wp(18),
    fontWeight: "800",
  },
  promoSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: wp(13),
    marginTop: 4,
    fontWeight: "500",
  },
  promoBadge: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  promoBadgeText: {
    fontSize: wp(11),
    fontWeight: "700",
  },
  promoIconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    paddingHorizontal: wp(20),
    marginTop: hp(28),
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(14),
  },
  sectionTitle: {
    fontSize: wp(17),
    fontWeight: "800",
    marginBottom: hp(12),
  },
  viewAll: {
    fontSize: wp(13),
    fontWeight: "700",
  },
  activeJobCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp(16),
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
  },
  activeJobIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: wp(14),
  },
  activeJobInfo: {
    flex: 1,
  },
  activeJobTitle: {
    fontSize: wp(15),
    fontWeight: "700",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 6,
  },
  statusPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: wp(12),
    fontWeight: "600",
    textTransform: "capitalize",
  },
  activeJobPrice: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  priceValue: {
    fontSize: wp(15),
    fontWeight: "800",
  },
  reviewsList: {
    paddingRight: wp(20),
  },
  reviewCard: {
    width: wp(240),
    padding: wp(16),
    borderRadius: 24,
    borderWidth: 1,
    marginRight: 16,
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  stars: {
    flexDirection: "row",
    gap: 2,
  },
  reviewDate: {
    fontSize: wp(10),
    fontWeight: "700",
  },
  reviewText: {
    fontSize: wp(13),
    fontStyle: "italic",
    lineHeight: 18,
    opacity: 0.9,
  },
  reviewDivider: {
    height: 1,
    width: "100%",
    marginVertical: 12,
    opacity: 0.5,
  },
  reviewerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  initialCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  initialText: {
    fontSize: wp(11),
    fontWeight: "800",
  },
  reviewerName: {
    fontSize: wp(12),
    fontWeight: "700",
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  serviceChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    width: (wp(360) - 40 - 12) / 2,
    gap: 10,
  },
  serviceIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceLabel: {
    fontSize: wp(13),
    fontWeight: "700",
    flex: 1,
  },
});
