import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useContext, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";

import AppInput from "../../components/inputs/AppInput";
import AppButton from "../../components/buttons/AppButton";
import ErrorBanner from "../../components/common/ErrorBanner";
import SuccessModal from "../../components/modals/SuccessModal";

export default function VendorChangePasswordScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isFormValid =
    currentPassword.length > 0 &&
    newPassword.length >= 6 &&
    confirmPassword === newPassword;

  const handleChangePassword = () => {
    if (!currentPassword) {
      setError("Current password is required");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError(null);
    setLoading(true);

    // 🔁 Fake API call
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
    }, 1500);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Change Password
        </Text>

        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.card,
          { backgroundColor: theme.card },
        ]}
      >
        <Text style={[styles.title, { color: theme.text }]}>
          Update Your Password
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          Please enter your current password and choose a new one
        </Text>

        <ErrorBanner message={error} />

        <AppInput
          label="Current Password"
          placeholder="Enter current password"
          secureTextEntry
          value={currentPassword}
          onChangeText={setCurrentPassword}
          icon={
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.subtitle}
            />
          }
        />

        <AppInput
          label="New Password"
          placeholder="Enter new password"
          secureTextEntry
          value={newPassword}
          onChangeText={setNewPassword}
          icon={
            <Ionicons
              name="key-outline"
              size={18}
              color={theme.subtitle}
            />
          }
        />

        <AppInput
          label="Confirm New Password"
          placeholder="Re-enter new password"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          error={confirmPassword && confirmPassword !== newPassword}
          icon={
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color={theme.subtitle}
            />
          }
        />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <AppButton
          title="Update Password"
          loading={loading}
          disabled={!isFormValid}
          onPress={handleChangePassword}
        />
      </View>

      {/* SUCCESS MODAL */}
      <SuccessModal
        visible={showSuccess}
        title="Password Updated"
        message="Your password has been changed successfully."
        buttonText="Back to Settings"
        onPress={() => {
          setShowSuccess(false);
          navigation.goBack();
        }}
        autoClose={false}
      />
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

  card: {
    flexGrow: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: wp(20),
    paddingTop: hp(24),
  },

  title: {
    fontSize: wp(18),
    fontWeight: "700",
    marginBottom: hp(6),
  },

  subtitle: {
    fontSize: wp(12),
    lineHeight: 18,
    marginBottom: hp(20),
  },

  footer: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(30),
  },
});
