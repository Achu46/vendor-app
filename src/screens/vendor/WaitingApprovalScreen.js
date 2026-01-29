import { View, Text, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { AuthContext } from "../../context/AuthContext";
import AppButton from "../../components/buttons/AppButton";
import { wp, hp } from "../../utils/layout";

export default function WaitingApprovalScreen() {
  const { theme } = useContext(ThemeContext);
  const { logout, refreshVendor } = useContext(AuthContext);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      <Text style={[styles.title, { color: theme.text }]}>
        Profile Under Review ⏳
      </Text>

      <Text style={[styles.subtitle, { color: theme.subtitle }]}>
        Thank you for submitting your details.
      </Text>

      <Text style={[styles.message, { color: theme.subtitle }]}>
        Our admin team is reviewing your profile. Once approved, you will be
        able to access your dashboard and start receiving jobs.
      </Text>

      <View style={styles.actions}>
        <AppButton title="Refresh Status" onPress={refreshVendor} />

        <AppButton title="Logout" type="outline" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(20),
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: wp(22),
    fontWeight: "700",
    marginBottom: hp(10),
    textAlign: "center",
  },

  subtitle: {
    fontSize: wp(14),
    marginBottom: hp(10),
    textAlign: "center",
  },

  message: {
    fontSize: wp(13),
    textAlign: "center",
    marginBottom: hp(30),
    lineHeight: 20,
  },

  actions: {
    width: "100%",
    gap: hp(12),
  },
});
