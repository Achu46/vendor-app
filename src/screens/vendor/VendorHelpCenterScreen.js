import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";

const faqs = [
  {
    question: "How do I accept job requests?",
    answer:
      "Go to the Requests tab, review the job details, and tap Accept to start the job.",
  },
  {
    question: "How do I withdraw my earnings?",
    answer:
      "Navigate to Payments, then tap Withdraw to transfer your balance.",
  },
  {
    question: "How do I change my password?",
    answer:
      "Open Settings → Change Password to update your account credentials.",
  },
  {
    question: "What happens if I reject a job?",
    answer:
      "Rejected jobs will be reassigned to another vendor without penalty.",
  },
];

export default function VendorHelpCenterScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Help Center
        </Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {faqs.map((item, index) => (
          <View
            key={index}
            style={[styles.card, { backgroundColor: theme.card }]}
          >
            <Text style={[styles.question, { color: theme.text }]}>
              {item.question}
            </Text>
            <Text style={[styles.answer, { color: theme.subtitle }]}>
              {item.answer}
            </Text>
          </View>
        ))}

        {/* CONTACT SUPPORT */}
        <TouchableOpacity
          style={[styles.supportBtn, { backgroundColor: theme.brand }]}
        >
          <Ionicons name="mail-outline" size={18} color="#fff" />
          <Text style={styles.supportText}>Contact Support</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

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

  card: {
    borderRadius: 16,
    padding: wp(16),
    marginBottom: hp(14),
  },

  question: {
    fontSize: wp(14),
    fontWeight: "600",
    marginBottom: hp(6),
  },

  answer: {
    fontSize: wp(12),
    lineHeight: 18,
  },

  supportBtn: {
    flexDirection: "row",
    height: hp(46),
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: hp(20),
  },

  supportText: {
    color: "#fff",
    fontSize: wp(14),
    fontWeight: "600",
  },
});
