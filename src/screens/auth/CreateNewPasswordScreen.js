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
import SuccessModal from "../../components/modals/SuccessModal";

export default function CreateNewPasswordScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  // Success pop-up
  const [showSuccess, setShowSuccess] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [secure1, setSecure1] = useState(true);
  const [secure2, setSecure2] = useState(true);

  const isFormValid = password.length >= 6 && confirmPassword === password;

  const handleContinue = () => {
    if (!isFormValid) return;

    // Navigate to success modal / login later
    setShowSuccess(true);
    navigation.navigate("Login");
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.brand, { color: theme.brand }]}>LabourBook</Text>

        <View style={{ width: 22 }} />
      </View>

      {/* CARD */}
      <ScrollView
        contentContainerStyle={[styles.card, { backgroundColor: theme.card }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: theme.text }]}>
          Create New Password
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          Create your new password
        </Text>

        <AppInput
          label="Password"
          placeholder="Input your password"
          secureTextEntry={secure1}
          value={password}
          onChangeText={setPassword}
          icon={
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.subtitle}
            />
          }
          rightIcon={
            <TouchableOpacity onPress={() => setSecure1(!secure1)}>
              <Ionicons
                name={secure1 ? "eye-off-outline" : "eye-outline"}
                size={18}
                color={theme.subtitle}
              />
            </TouchableOpacity>
          }
        />

        <AppInput
          label="Confirm New Password"
          placeholder="Input your password"
          secureTextEntry={secure2}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          icon={
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.subtitle}
            />
          }
          rightIcon={
            <TouchableOpacity onPress={() => setSecure2(!secure2)}>
              <Ionicons
                name={secure2 ? "eye-off-outline" : "eye-outline"}
                size={18}
                color={theme.subtitle}
              />
            </TouchableOpacity>
          }
        />
      </ScrollView>

      {/* FOOTER BUTTON */}
      <View style={styles.footer}>
        <AppButton
          title="Continue"
          onPress={handleContinue}
          disabled={!isFormValid}
        />
      </View>

      <SuccessModal
        visible={showSuccess}
        title="Successful"
        message="Your password has been successfully to your new password"
        buttonText="Continue to Login"
        onPress={() => {
          setShowSuccess(false);
          navigation.navigate("Login");
        }}
        autoClose={false} // optional: keep modal open until button click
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
    paddingBottom: hp(10),
  },

  brand: {
    fontSize: wp(15),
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
    fontSize: wp(20),
    fontWeight: "700",
    marginBottom: hp(6),
  },

  subtitle: {
    fontSize: wp(12),
    marginBottom: hp(24),
  },

  footer: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(30),
  },
});
