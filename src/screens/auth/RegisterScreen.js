import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useContext, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, AntDesign, FontAwesome } from "@expo/vector-icons";

import AppInput from "../../components/inputs/AppInput";
import AppButton from "../../components/buttons/AppButton";
import ErrorBanner from "../../components/common/ErrorBanner";
import SuccessModal from "../../components/modals/SuccessModal";

import { vendorRegister } from "../../api/auth.service";

export default function RegisterScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  // Success Screen
  const [showSuccess, setShowSuccess] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const isFormValid =
    name.length > 0 &&
    isValidEmail(email) &&
    phone.length >= 8 &&
    password.length >= 6;

  const handleRegister = async () => {
    if (!name) return setError("Name is required");
    if (!isValidEmail(email)) return setError("Your email is incorrect");
    if (!phone) return setError("Phone is required");
    if (!password) return setError("Password is required");

    try {
      setError(null);
      setLoading(true);

      await vendorRegister({
        name,
        email,
        phone,
        password,
      });

      setShowSuccess(true); // backend success
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[styles.container, styles.center]}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <Text style={[styles.brand, { color: theme.brand }]}>LabourBook</Text>

      {/* CARD */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.title, { color: theme.text }]}>
          Create Account
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          Create your account to explore LabourBook
        </Text>

        <View style={styles.form}>
          <ErrorBanner message={error} />

          <AppInput
            label="Name"
            placeholder="Input your name"
            value={name}
            onChangeText={setName}
            error={error === "Name is required"}
            icon={
              <Ionicons
                name="person-outline"
                size={18}
                color={theme.subtitle}
              />
            }
          />

          <AppInput
            label="Email"
            placeholder="Input your email"
            value={email}
            onChangeText={setEmail}
            error={error && !isValidEmail(email)}
            icon={
              <Ionicons name="mail-outline" size={18} color={theme.subtitle} />
            }
          />

          <AppInput
            label="Phone"
            placeholder="Input your phone number"
            value={phone}
            onChangeText={setPhone}
            icon={
              <Ionicons name="call-outline" size={18} color={theme.subtitle} />
            }
          />

          <AppInput
            label="Password"
            placeholder="Input your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            error={error === "Password is required"}
            icon={
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={theme.subtitle}
              />
            }
          />

          <AppButton
            title="Register"
            loading={loading}
            disabled={!isFormValid}
            onPress={handleRegister}
          />

          {/* DIVIDER */}
          <View style={styles.divider}>
            <View style={[styles.line, { backgroundColor: theme.border }]} />
            <Text style={[styles.or, { color: theme.subtitle }]}>
              Or Sign up with
            </Text>
            <View style={[styles.line, { backgroundColor: theme.border }]} />
          </View>

          {/* SOCIAL */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={[styles.socialBtn, { borderColor: theme.border }]}
            >
              <AntDesign name="google" size={20} color="#EA4335" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialBtn, { borderColor: theme.border }]}
            >
              <FontAwesome name="apple" size={20} color={theme.text} />
            </TouchableOpacity>
          </View>

          {/* LOGIN */}
          <Text style={[styles.register, { color: theme.subtitle }]}>
            Already have an account?{" "}
            <Text
              style={{ color: theme.brand }}
              onPress={() => navigation.navigate("Login")}
            >
              Login
            </Text>
          </Text>
        </View>
      </View>

      <SuccessModal
        visible={showSuccess}
        title="Successful"
        message="Your account has been successfully to registration"
        buttonText="Continue to Home"
        onPress={() => {
          setShowSuccess(false);
          navigation.navigate("Login"); // or Home later
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(40),
  },
  center: {
    flexGrow: 1,
    justifyContent: "center",
  },
  brand: {
    fontSize: wp(16),
    fontWeight: "600",
    marginBottom: hp(20),
  },
  card: {
    borderRadius: 20,
    padding: wp(20),
    borderWidth: 1,
  },
  title: {
    fontSize: wp(22),
    fontWeight: "700",
  },
  subtitle: {
    fontSize: wp(13),
    marginTop: hp(6),
  },
  form: {
    marginTop: hp(24),
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: hp(20),
  },
  line: {
    flex: 1,
    height: 1,
  },
  or: {
    marginHorizontal: 10,
    fontSize: wp(12),
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  socialBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  register: {
    marginTop: hp(20),
    textAlign: "center",
    fontSize: wp(12),
  },
});
