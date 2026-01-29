import { View, Text, TextInput, StyleSheet } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { colors } from "../../theme/colors";
import { wp, hp } from "../../utils/layout";

export default function AppInput({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  secureTextEntry,
  icon,
}) {
  //   const { themeMode } = useContext(ThemeContext);
  //   const theme = colors[themeMode];

  const { theme } = useContext(ThemeContext);

  return (
    <View style={{ marginBottom: hp(14) }}>
      <Text style={[styles.label, { color: theme.subtitle }]}>{label}</Text>

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.inputBg,
            borderColor: error ? theme.danger : theme.border,
            flexDirection: "row",
            alignItems: "center",
          },
        ]}
      >
        {icon}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.subtitle}
          secureTextEntry={secureTextEntry}
          style={[styles.input, { color: theme.text, flex: 1 }]}
        />
      </View>

      {error && (
        <Text style={[styles.error, { color: theme.danger }]}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: wp(13),
    marginBottom: hp(6),
  },
  inputWrapper: {
    height: hp(52),
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: "center",
    paddingHorizontal: wp(14),
  },
  input: {
    fontSize: wp(14),
    marginLeft: wp(8),
  },
  error: {
    fontSize: wp(11),
    marginTop: hp(6),
  },
});
