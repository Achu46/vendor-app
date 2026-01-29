import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";

export default function JobCard({
  title,
  price,
  rating,
  image,
  onPress,
}) {
  const { theme } = useContext(ThemeContext);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: theme.card },
      ]}
    >
      <Image
        source={image}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          {title}
        </Text>

        <View style={styles.row}>
          <Text style={[styles.price, { color: theme.brand }]}>
            {price}
          </Text>

          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#FFC107" />
            <Text style={[styles.ratingText, { color: theme.text }]}>
              {rating}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: wp(20),
    borderRadius: 18,
    overflow: "hidden",
    marginTop: hp(14),
  },
  image: {
    width: "100%",
    height: hp(120),
  },
  content: {
    padding: wp(14),
  },
  title: {
    fontSize: wp(14),
    fontWeight: "600",
    marginBottom: hp(6),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: wp(14),
    fontWeight: "700",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: wp(12),
    fontWeight: "500",
  },
});
