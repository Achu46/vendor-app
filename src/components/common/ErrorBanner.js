import { View, Text, StyleSheet } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";

export default function ErrorBanner({ message }) {
  const { theme } = useContext(ThemeContext);

  if (!message) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.danger + "20" }]}>
      <Text style={[styles.text, { color: theme.danger }]}>ⓘ {message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    paddingVertical: hp(10),
    paddingHorizontal: wp(12),
    marginBottom: hp(14),
  },
  text: {
    fontSize: wp(12),
    fontWeight: "500",
  },
});
