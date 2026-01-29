import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
} from "react-native";
import { useContext, useEffect, useRef } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import ConfettiCannon from "react-native-confetti-cannon";

export default function SuccessModal({
  visible,
  title = "Successful",
  message = "Your account has been successfully to registration",
  buttonText = "Continue to Home",
  onPress,
  autoClose = true,
}) {
  const { theme } = useContext(ThemeContext);

  const scaleAnim = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    if (visible) {
      // 1️⃣ HAPTIC FEEDBACK
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // 2️⃣ SCALE ANIMATION
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();

      // 3️⃣ AUTO CLOSE
      if (autoClose) {
        const timer = setTimeout(() => {
          onPress?.();
        }, 2000);

        return () => clearTimeout(timer);
      }
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        {/* 🎉 CONFETTI */}
        {visible && (
          <ConfettiCannon count={80} origin={{ x: wp(160), y: 0 }} fadeOut />
        )}

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={[styles.iconWrapper, { backgroundColor: theme.brand }]}>
            <Ionicons name="checkmark" size={34} color="#fff" />
          </View>

          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>

          <Text style={[styles.message, { color: theme.subtitle }]}>
            {message}
          </Text>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.brand }]}
            onPress={onPress}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: wp(20),
  },
  card: {
    width: "100%",
    borderRadius: 24,
    paddingVertical: hp(28),
    paddingHorizontal: wp(20),
    alignItems: "center",
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp(18),
  },
  title: {
    fontSize: wp(20),
    fontWeight: "700",
    marginBottom: hp(6),
  },
  message: {
    fontSize: wp(13),
    textAlign: "center",
    lineHeight: 20,
    marginBottom: hp(24),
  },
  button: {
    height: hp(48),
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontSize: wp(14),
    fontWeight: "600",
  },
});
