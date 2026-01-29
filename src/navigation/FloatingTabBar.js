import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useContext } from "react";
import { ThemeContext } from "../theme/ThemeContext";

export default function FloatingTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  const { theme } = useContext(ThemeContext);

  const icons = [
    "home-outline",
    "list-outline",
    "person-outline",
  ];

  return (
    <View style={[styles.wrapper, { bottom: insets.bottom + 12 }]}>
      <View
        style={[
          styles.container,
          {
            backgroundColor:
              theme.mode === "dark"
                ? "rgba(15,23,42,0.9)"
                : "rgba(255,255,255,0.95)",
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={[
                styles.iconBtn,
                isFocused && {
                  backgroundColor: theme.brand,
                },
              ]}
            >
              <Ionicons
                name={icons[index]}
                size={22}
                color={isFocused ? "#fff" : theme.text}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },

  container: {
    flexDirection: "row",
    padding: 8,
    borderRadius: 40,
    gap: 12,
    elevation: 12,
  },

  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
});
