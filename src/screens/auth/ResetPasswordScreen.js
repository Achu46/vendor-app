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


export default function ResetPasswordScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleContinue = () => {
    if (!isValidEmail(email)) {
      setError("Invalid email address");
      return;
    }

    setError(null);
    navigation.navigate("Otp");
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons
            name="chevron-back"
            size={22}
            color={theme.text}
          />
        </TouchableOpacity>

        <Text style={[styles.brand, { color: theme.brand }]}>
          LabourBook
        </Text>

        <View style={{ width: 22 }} />
      </View>

      {/* CARD */}
      <ScrollView
        contentContainerStyle={[
          styles.card,
          { backgroundColor: theme.card },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: theme.text }]}>
          Reset Your Password
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          Please enter your email and we will send an OTP code in
          the next step to reset your password
        </Text>

        <AppInput
          label="Email"
          placeholder="Input your email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setError(null);
          }}
          error={error}
          icon={
            <Ionicons
              name="mail-outline"
              size={18}
              color={theme.subtitle}
            />
          }
        />
      </ScrollView>

      {/* BOTTOM BUTTON */}
      <View style={styles.footer}>
        <AppButton
          title="Continue"
          onPress={handleContinue}
          disabled={!isValidEmail(email)}
        />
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
    marginBottom: hp(8),
  },

  subtitle: {
    fontSize: wp(12),
    lineHeight: 18,
    marginBottom: hp(24),
  },

  footer: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(30),
  },
});
