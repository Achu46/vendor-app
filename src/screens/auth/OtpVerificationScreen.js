import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { useContext, useRef, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";

export default function OtpVerificationScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleBackspace = (key, index) => {
    if (key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const isComplete = otp.every((d) => d !== "");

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
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.title, { color: theme.text }]}>
          OTP Code Verification
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          We have sent an OTP code to your email
        </Text>

        {/* OTP INPUTS */}
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              value={digit}
              onChangeText={(v) => handleChange(v, index)}
              onKeyPress={({ nativeEvent }) =>
                handleBackspace(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              style={[
                styles.otpInput,
                {
                  backgroundColor: theme.inputBg,
                  borderColor: digit ? theme.brand : theme.border,
                  color: theme.text,
                },
              ]}
            />
          ))}
        </View>
      </ScrollView>

      {/* CONFIRM BUTTON */}
      <View style={styles.footer}>
        <TouchableOpacity
          disabled={!isComplete}
          onPress={() => navigation.navigate("CreateNewPassword")}
          style={[
            styles.button,
            {
              backgroundColor: isComplete ? theme.brand : theme.border,
            },
          ]}
        >
          <Text style={styles.buttonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: hp(10),
  },

  subtitle: {
    fontSize: wp(12),
    lineHeight: 18,
    textAlign: "center",
    marginBottom: hp(26),
  },

  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  otpInput: {
    width: wp(46),
    height: hp(48),
    borderRadius: 12,
    borderWidth: 1,
    textAlign: "center",
    fontSize: wp(16),
    fontWeight: "600",
  },

  footer: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(30),
  },

  button: {
    height: hp(48),
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: wp(14),
    fontWeight: "600",
  },
});
