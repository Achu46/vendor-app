import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function PromoCard({
  title,
  subtitle,
  buttonText,
  onPress,
  image,
}) {
  const { theme } = useContext(ThemeContext);

  const navigation = useNavigation();
  return (
    <View style={[styles.card, { backgroundColor: theme.brand }]}>
      {/* LEFT CONTENT */}
      <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>{buttonText}</Text>
          <Ionicons name="arrow-forward" size={14} color="#000" />
        </TouchableOpacity>
      </View>

      {/* IMAGE */}
      <Image source={image} style={styles.image} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: wp(20),
    borderRadius: 20,
    padding: wp(16),
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(20),
  },
  left: {
    flex: 1,
  },
  title: {
    color: "#fff",
    fontSize: wp(15),
    fontWeight: "700",
  },
  subtitle: {
    color: "#E9F6EE",
    fontSize: wp(12),
    marginVertical: hp(6),
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    alignSelf: "flex-start",
    paddingHorizontal: wp(12),
    paddingVertical: hp(6),
    borderRadius: 20,
    gap: 6,
    marginTop: hp(6),
  },
  buttonText: {
    fontSize: wp(12),
    fontWeight: "600",
    color: "#000",
  },
  image: {
    width: wp(90),
    height: hp(90),
  },
});
