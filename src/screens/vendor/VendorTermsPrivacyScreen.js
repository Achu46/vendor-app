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

export default function VendorTermsPrivacyScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Terms & Privacy
        </Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Terms of Service
        </Text>

        <Text style={[styles.paragraph, { color: theme.subtitle }]}>
          By using LabourBook Vendor platform, you agree to comply with all
          applicable laws and regulations. Vendors are responsible for the
          quality, safety, and legality of the services they provide.
        </Text>

        <Text style={[styles.paragraph, { color: theme.subtitle }]}>
          Any misuse, fraud, or violation of platform policies may result in
          suspension or termination of your vendor account.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Privacy Policy
        </Text>

        <Text style={[styles.paragraph, { color: theme.subtitle }]}>
          We respect your privacy. Your personal information is securely stored
          and used only to provide services, process payments, and improve user
          experience.
        </Text>

        <Text style={[styles.paragraph, { color: theme.subtitle }]}>
          LabourBook does not sell or share your personal data with third parties
          without your consent, except as required by law.
        </Text>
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

  sectionTitle: {
    fontSize: wp(15),
    fontWeight: "700",
    marginBottom: hp(8),
    marginTop: hp(18),
  },

  paragraph: {
    fontSize: wp(12),
    lineHeight: 20,
    marginBottom: hp(12),
  },
});
