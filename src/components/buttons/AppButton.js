import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { colors } from "../../theme/colors";
import { wp, hp } from "../../utils/layout";

export default function AppButton({ title, disabled, loading, onPress }) {
  const { theme } = useContext(ThemeContext);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: disabled || loading ? theme.border : theme.brand,
        },
      ]}
    >
      <Text style={styles.text}>{loading ? "Loading..." : title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: hp(52),
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp(8),
  },
  text: {
    color: "#fff",
    fontSize: wp(14),
    fontWeight: "600",
  },
});
