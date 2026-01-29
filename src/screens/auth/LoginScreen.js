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

import AppInput from "../../components/inputs/AppInput";
import AppButton from "../../components/buttons/AppButton";
import ErrorBanner from "../../components/common/ErrorBanner";
import { Ionicons, AntDesign, FontAwesome } from "@expo/vector-icons";
import { AuthContext } from "../../context/AuthContext";
import { vendorLogin } from "../../api/auth.service";

export default function LoginScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  // 🔴 UI ERROR STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const [approvalPending, setApprovalPending] = useState(false);

  const isValidEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const { login } = useContext(AuthContext);

  const isFormValid = isValidEmail(email) && password.length > 0;

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = await vendorLogin({ email, password });

      login(token); // 🔥 AuthContext switches app
    } catch (err) {
      if (err.response?.status === 403) {
        setApprovalPending(true);
        setError(null); // 👈 not an error
      } else {
        setError(err.response?.data?.message || "Login failed");
      }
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
          Hi, Welcome Back 👋
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          Sign in to your account
        </Text>

        <View style={styles.form}>
          {/* 🔴 ERROR BANNER */}
          {approvalPending && (
            <View style={styles.infoBanner}>
              <Text style={styles.infoText}>
                Your vendor account is under admin review. Please wait for
                approval.
              </Text>
            </View>
          )}

          <ErrorBanner message={error} />

          <AppInput
            label="Email"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            error={error && !isValidEmail(email)}
            icon={
              <Ionicons name="mail-outline" size={18} color={theme.subtitle} />
            }
          />
          <AppInput
            label="Password"
            placeholder="Password"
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

          {/* REMEMBER + FORGOT */}
          <View style={styles.row}>
            <View style={styles.remember}>
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  {
                    borderColor: theme.border,
                    backgroundColor: remember ? theme.brand : "transparent",
                  },
                ]}
                onPress={() => setRemember(!remember)}
              />

              <Text style={[styles.rememberText, { color: theme.subtitle }]}>
                Remember me
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate("ResetPassword")}
            >
              <Text style={[styles.forgot, { color: theme.brand }]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          <AppButton
            title={approvalPending ? "Approval Pending" : "Login"}
            loading={loading}
            disabled={!isFormValid || approvalPending}
            onPress={handleLogin}
          />

          {/* DIVIDER */}
          <View style={styles.divider}>
            <View style={[styles.line, { backgroundColor: theme.border }]} />
            <Text style={[styles.or, { color: theme.subtitle }]}>
              Or Sign in with
            </Text>
            <View style={[styles.line, { backgroundColor: theme.border }]} />
          </View>

          {/* SOCIAL */}
          <View style={styles.socialRow}>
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
          </View>

          {/* REGISTER */}
          <Text style={[styles.register, { color: theme.subtitle }]}>
            Don’t have an account?{" "}
            <Text
              style={{ color: theme.brand }}
              onPress={() => navigation.navigate("Register")}
            >
              Register
            </Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: hp(30),
    paddingHorizontal: wp(20),
    paddingBottom: hp(40),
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

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(10),
  },

  remember: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    marginRight: 8,
  },

  rememberText: {
    fontSize: wp(12),
  },

  forgot: {
    fontSize: wp(12),
    fontWeight: "500",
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
  center: {
    flexGrow: 1,
    justifyContent: "center",
  },
  infoBanner: {
    backgroundColor: "#FFF4E5",
    borderRadius: 10,
    padding: 12,
    marginBottom: hp(16),
    borderWidth: 1,
    borderColor: "#FFD59E",
  },

  infoText: {
    color: "#B26A00",
    fontSize: wp(12),
    textAlign: "center",
  },
});
