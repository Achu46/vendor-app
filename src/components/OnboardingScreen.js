import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../theme/ThemeContext";

export default function OnboardingScreen({
  title,
  subtitle,
  image,
  onNext,
  variant = "photo", // 'photo' | 'illustration'
}) {
  const { theme } = useContext(ThemeContext);
  const isIllustration = variant === "illustration";

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Top Green Section */}
      <View style={[styles.top, { backgroundColor: theme.brand }]}>
        <Text style={styles.logo}>LabourBook</Text>

        {/* IMAGE WRAPPER (THIS IS THE KEY FIX) */}
        <View
          style={[
            styles.imageWrapper,
            isIllustration && styles.illustrationWrapper,
          ]}
        >
          <Image
            source={image}
            style={[styles.image, isIllustration && styles.illustrationImage]}
          />
        </View>
      </View>

      {/* Bottom Content */}
      <View style={[styles.bottom, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>

        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          {subtitle}
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.brand }]}
          onPress={onNext}
        >
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  top: {
    flex: 0.55,
    borderBottomLeftRadius: 70,
    borderBottomRightRadius: 70,
    alignItems: "center",
    paddingTop: 50,
  },

  logo: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 25,
  },

  /* ===== IMAGE STYLES ===== */

  imageWrapper: {
    width: 260,
    height: 260,
    borderRadius: 130, // 👈 makes it circular
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },

  illustrationWrapper: {
    width: 240,
    height: 180,
    borderRadius: 0, // 👈 flat for illustrations
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover", // for worker photos
  },

  illustrationImage: {
    resizeMode: "contain", // for flat illustrations
  },

  /* ===== BOTTOM ===== */

  bottom: {
    flex: 0.45,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 30,
  },

  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  arrow: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
});
