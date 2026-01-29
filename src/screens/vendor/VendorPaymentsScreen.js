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
import { getVendorPayouts } from "../../api/vendor.service";
import { useState, useEffect } from "react";

const transactions = [
  {
    id: 1,
    title: "House Cleaning",
    date: "Today • 10:30 AM",
    amount: "+ $50",
    status: "Completed",
  },
  {
    id: 2,
    title: "Plumbing Repair",
    date: "Yesterday • 3:00 PM",
    amount: "+ $70",
    status: "Completed",
  },
  {
    id: 3,
    title: "Painting Service",
    date: "Apr 17, 2024",
    amount: "+ $120",
    status: "Completed",
  },
];

export default function VendorPaymentsScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [payouts, setPayouts] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchPayouts();
  }, []);

  const fetchPayouts = async () => {
    try {
      const res = await getVendorPayouts();
      setPayouts(res);
      const sum = res.reduce((acc, p) => acc + p.vendorEarning, 0);
      setTotal(sum);
    } catch (err) {
      console.log("PAYOUTS ERROR:", err);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Payments
        </Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* BALANCE CARD */}
        <View style={[styles.balanceCard, { backgroundColor: theme.brand }]}>
          <Text style={styles.balanceLabel}>Total Earned</Text>
          <Text style={styles.balanceAmount}>₹{total}</Text>

          <TouchableOpacity style={styles.withdrawBtn}>
            <Text style={styles.withdrawText}>Request Payout</Text>
          </TouchableOpacity>
        </View>

        {/* TRANSACTIONS */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Recent Payouts
        </Text>

        {payouts.length === 0 && (
            <Text style={{ color: theme.subtitle, textAlign: 'center', marginTop: 20 }}>No payout history yet.</Text>
        )}

        {payouts.map((item) => (
          <View
            key={item._id}
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View style={styles.row}>
              <View>
                <Text style={[styles.title, { color: theme.text }]}>
                  Payout Request
                </Text>
                <Text style={[styles.date, { color: theme.subtitle }]}>
                  {new Date(item.createdAt).toLocaleDateString()}
                </Text>
              </View>

              <Text style={[styles.amount, { color: theme.brand }]}>
                ₹{item.vendorEarning}
              </Text>
            </View>

            <View style={styles.statusRow}>
              <Ionicons 
                name={item.payoutStatus === "PAID" ? "checkmark-circle" : "time"} 
                size={14} 
                color={item.payoutStatus === "PAID" ? theme.brand : "#FF9800"} 
              />
              <Text style={[styles.status, { color: theme.subtitle }]}>
                {item.payoutStatus}
              </Text>
            </View>
          </View>
        ))}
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

  balanceCard: {
    borderRadius: 20,
    padding: wp(20),
    marginBottom: hp(24),
  },

  balanceLabel: {
    color: "#EAF6EE",
    fontSize: wp(12),
  },

  balanceAmount: {
    color: "#fff",
    fontSize: wp(26),
    fontWeight: "700",
    marginVertical: hp(10),
  },

  withdrawBtn: {
    backgroundColor: "#fff",
    height: hp(40),
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    width: wp(120),
  },

  withdrawText: {
    color: "#000",
    fontSize: wp(13),
    fontWeight: "600",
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

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(6),
    gap: 6,
  },

  status: {
    fontSize: wp(11),
  },
});
