import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";

export default function VendorSettingsScreen({ navigation }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [notifications, setNotifications] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Settings
        </Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* APP SETTINGS */}
        <Text style={[styles.sectionTitle, { color: theme.subtitle }]}>
          App Preferences
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <SettingRow
            icon="moon-outline"
            label="Dark Mode"
            right={
              <Switch
                value={theme.mode === "dark"}
                onValueChange={toggleTheme}
              />
            }
          />

          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            right={
              <Switch value={notifications} onValueChange={setNotifications} />
            }
          />

          <SettingRow
            icon="location-outline"
            label="Location Access"
            right={
              <Switch
                value={locationAccess}
                onValueChange={setLocationAccess}
              />
            }
          />
        </View>

        {/* ACCOUNT */}
        <Text style={[styles.sectionTitle, { color: theme.subtitle }]}>
          Account
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate("VendorEditProfile")}
          >
            <Ionicons name="person-outline" size={20} color={theme.brand} />
            <Text style={[styles.rowText, { color: theme.text }]}>
              Edit Profile
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.subtitle} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate("VendorChangePassword")}
          >
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={theme.brand}
            />
            <Text style={[styles.rowText, { color: theme.text }]}>
              Change Password
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.subtitle} />
          </TouchableOpacity>
        </View>

        {/* SUPPORT */}
        <Text style={[styles.sectionTitle, { color: theme.subtitle }]}>
          Support
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate("VendorHelpCenter")}
          >
            <Ionicons
              name="help-circle-outline"
              size={20}
              color={theme.brand}
            />
            <Text style={[styles.rowText, { color: theme.text }]}>
              Help Center
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.subtitle} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate("VendorTermsPrivacy")}
          >
            <Ionicons
              name="document-text-outline"
              size={20}
              color={theme.brand}
            />
            <Text style={[styles.rowText, { color: theme.text }]}>
              Terms & Privacy
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.subtitle} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* REUSABLE ROW */
function SettingRow({ icon, label, right }) {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={20} color={theme.brand} />
      <Text style={[styles.rowText, { color: theme.text }]}>{label}</Text>
      {right}
    </View>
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

  sectionTitle: {
    fontSize: wp(12),
    fontWeight: "600",
    marginBottom: hp(10),
  },

  card: {
    borderRadius: 16,
    paddingHorizontal: wp(16),
    paddingVertical: hp(6),
    marginBottom: hp(20),
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp(14),
    gap: 12,
  },

  rowText: {
    flex: 1,
    fontSize: wp(14),
    fontWeight: "500",
  },
});
