import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import { useContext, useEffect, useRef } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { AntDesign, FontAwesome } from "@expo/vector-icons";

export default function AuthScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  // Slide-up animation
  const slideAnim = useRef(new Animated.Value(hp(350))).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* HEADER */}
      <Text style={[styles.logo, { color: theme.brand }]}>LabourBook</Text>

      {/* ILLUSTRATION */}
      <Image
        source={require("../../assets/images/auth-illustration.png")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* BOTTOM CARD */}
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.brand,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.title}>Let’s Explore{"\n"}LabourBook</Text>

        {/* GOOGLE */}
        <TouchableOpacity style={styles.socialBtn}>
          <AntDesign name="google" size={18} color="#EA4335" />
          <Text style={styles.socialText}>Sign in with Google</Text>
        </TouchableOpacity>

        {/* APPLE */}
        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="apple" size={18} color="#000" />
          <Text style={styles.socialText}>Sign in with Apple</Text>
        </TouchableOpacity>

        {/* DIVIDER */}
        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.or}>Or Sign in with</Text>
          <View style={styles.line} />
        </View>

        {/* EMAIL */}
        <TouchableOpacity
          style={styles.emailBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.emailText}>Sign in with Email</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: hp(50),
  },

  logo: {
    fontSize: wp(16),
    fontWeight: "600",
    marginBottom: hp(20),
  },

  image: {
    width: wp(260),
    height: hp(220),
    marginBottom: hp(10),
  },

  card: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: wp(20),
    paddingTop: hp(26),
    paddingBottom: hp(34),
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: wp(22),
    fontWeight: "700",
    textAlign: "center",
    marginBottom: hp(20),
  },

  socialBtn: {
    width: "100%",
    height: hp(44),
    backgroundColor: "#fff",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: hp(12),
  },

  socialText: {
    fontSize: wp(13),
    fontWeight: "500",
    color: "#000",
  },

  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: hp(16),
    width: "100%",
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.5)",
  },

  or: {
    marginHorizontal: 10,
    color: "#fff",
    fontSize: wp(12),
  },

  emailBtn: {
    width: "100%",
    height: hp(46),
    backgroundColor: "#000",
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },

  emailText: {
    color: "#fff",
    fontSize: wp(13),
    fontWeight: "600",
  },
});
