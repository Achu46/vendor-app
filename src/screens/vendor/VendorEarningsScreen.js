import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";
import { getVendorEarnings } from "../../api/vendor.service";
import { AuthContext } from "../../context/AuthContext";
import { useState, useEffect } from "react";

const stats = [
  { label: "Today", amount: "$120" },
  { label: "This Week", amount: "$640" },
  { label: "This Month", amount: "$2,450" },
];

const earnings = [
  {
    id: 1,
    title: "House Cleaning",
    date: "Today • 10:30 AM",
    amount: "+ $50",
  },
  {
    id: 2,
    title: "Plumbing Repair",
    date: "Yesterday • 3:00 PM",
    amount: "+ $70",
  },
  {
    id: 3,
    title: "Painting Service",
    date: "Apr 17, 2024",
    amount: "+ $120",
  },
];

const progressData = [
  { label: "Last Month", percent: 30 },
  { label: "This Month", percent: 50 },
  { label: "This Week", percent: 80 },
  { label: "Target", percent: 100 },
];

const MAX_BAR_HEIGHT = hp(140);

export default function VendorEarningsScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarnings();
  }, []);

  const fetchEarnings = async () => {
    try {
      const res = await getVendorEarnings();
      setData(res);
    } catch (err) {
      console.log("EARNINGS ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const statsList = [
    { label: "Pending Payout", amount: `₹${data?.pendingPayout || 0}` },
    { label: "Completed Jobs", amount: `${data?.completedJobs || 0}` },
    { label: "Target", amount: "₹10,000" }, // Placeholder target
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Earnings
        </Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* TOTAL CARD */}
        <View style={[styles.totalCard, { backgroundColor: theme.brand }]}>
          <Text style={styles.totalLabel}>Total Earnings</Text>
          <Text style={styles.totalAmount}>₹{data?.totalEarning || 0}</Text>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          {statsList.map((item, index) => (
            <View
              key={index}
              style={[styles.statCard, { backgroundColor: theme.card }]}
            >
              <Text style={[styles.statAmount, { color: theme.text }]}>
                {item.amount}
              </Text>
              <Text style={[styles.statLabel, { color: theme.subtitle }]}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>

        {/* HISTORY */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Recent Earnings
        </Text>

        {(data?.history || []).length === 0 && (
           <Text style={{ color: theme.subtitle, textAlign: 'center', marginTop: 10 }}>No earnings yet.</Text>
        )}

        {(data?.history || []).map((item) => (
          <View
            key={item.id}
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View style={styles.row}>
              <View>
                <Text style={[styles.title, { color: theme.text }]}>
                  {item.title}
                </Text>
                <Text style={[styles.date, { color: theme.subtitle }]}>
                  {item.date}
                </Text>
              </View>

              <Text style={[styles.amount, { color: theme.brand }]}>
                {item.amount}
              </Text>
            </View>
          </View>
        ))}

        {/* PERFORMANCE CHART */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Earnings Progress
        </Text>

        <View style={[styles.chartCard, { backgroundColor: theme.card }]}>
          <View style={styles.progressRow}>
            {progressData.map((item, index) => {
              const height = (item.percent / 100) * MAX_BAR_HEIGHT;

              return (
                <View key={index} style={styles.progressItem}>
                  <Text style={[styles.percentText, { color: theme.text }]}>
                    {item.percent}%
                  </Text>

                  <View style={styles.progressBarWrapper}>
                    <View
                      style={[
                        styles.progressBar,
                        {
                          height,
                          backgroundColor: theme.brand,
                        },
                      ]}
                    />
                  </View>

                  <Text
                    style={[styles.progressLabel, { color: theme.subtitle }]}
                  >
                    {item.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: wp(20),
    paddingTop: hp(50),
    paddingBottom: hp(14),
  },

  headerTitle: {
    fontSize: wp(16),
    fontWeight: "600",
  },

  content: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(30),
  },

  totalCard: {
    borderRadius: 20,
    padding: wp(20),
    marginBottom: hp(20),
  },

  totalLabel: {
    color: "#EAF6EE",
    fontSize: wp(12),
  },

  totalAmount: {
    color: "#fff",
    fontSize: wp(26),
    fontWeight: "700",
    marginTop: hp(6),
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: hp(24),
  },

  statCard: {
    width: "30%",
    borderRadius: 14,
    paddingVertical: hp(14),
    alignItems: "center",
  },

  statAmount: {
    fontSize: wp(15),
    fontWeight: "700",
  },

  statLabel: {
    fontSize: wp(11),
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: wp(15),
    fontWeight: "600",
    marginBottom: hp(12),
  },

  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: wp(14),
    marginBottom: hp(14),
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  title: {
    fontSize: wp(13),
    fontWeight: "600",
  },

  date: {
    fontSize: wp(11),
    marginTop: 2,
  },

  amount: {
    fontSize: wp(14),
    fontWeight: "700",
  },
  chartCard: {
    borderRadius: 16,
    paddingVertical: hp(16),
    paddingHorizontal: wp(10),
    marginBottom: hp(26),
  },

  chartRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  chartItem: {
    alignItems: "center",
    width: wp(36),
  },

  barWrapper: {
    height: hp(120),
    width: wp(12),
    backgroundColor: "rgba(0,0,0,0.05)",
    borderRadius: 6,
    justifyContent: "flex-end",
    overflow: "hidden",
  },

  bar: {
    width: "100%",
    borderRadius: 6,
  },

  dayLabel: {
    marginTop: hp(6),
    fontSize: wp(11),
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: hp(10),
  },

  progressItem: {
    alignItems: "center",
    width: wp(60),
  },

  progressBarWrapper: {
    height: MAX_BAR_HEIGHT,
    width: wp(22),
    backgroundColor: "rgba(0,0,0,0.06)",
    borderRadius: 10,
    justifyContent: "flex-end",
    overflow: "hidden",
    marginVertical: hp(6),
  },

  progressBar: {
    width: "100%",
    borderRadius: 10,
  },

  percentText: {
    fontSize: wp(13),
    fontWeight: "700",
  },

  progressLabel: {
    fontSize: wp(11),
    textAlign: "center",
    marginTop: hp(4),
  },
});
