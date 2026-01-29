import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { AuthContext } from "../../context/AuthContext";

export default function VendorProfileScreen({ navigation }) {
  const { vendor, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleLogout = async () => {
    await logout();
  };

  const menuItems = [
    { 
      section: "Account",
      items: [
        { title: "My Profile", icon: "person-outline", route: "VendorMyProfile", color: theme.brand },
        { title: "Settings", icon: "settings-outline", route: "VendorSettings", color: "#6366F1" },
        { title: "Change Password", icon: "lock-closed-outline", route: "VendorChangePassword", color: "#F59E0B" },
      ]
    },
    { 
      section: "Business",
      items: [
        { title: "Earnings", icon: "wallet-outline", route: "VendorEarnings", color: "#10B981" },
        { title: "Payments", icon: "card-outline", route: "VendorPayments", color: "#3B82F6" },
        { title: "Notifications", icon: "notifications-outline", route: "VendorNotifications", color: "#EC4899" },
      ]
    },
    { 
      section: "Support",
      items: [
        { title: "Help Center", icon: "help-circle-outline", route: "VendorHelpCenter", color: "#8B5CF6" },
        { title: "Terms & Privacy", icon: "document-text-outline", route: "VendorTermsPrivacy", color: "#64748B" },
      ]
    }
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      
      {/* HEADER */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Menu</Text>
        <TouchableOpacity 
          style={[styles.themeBtn, { backgroundColor: theme.surface }]} 
          onPress={toggleTheme}
        >
          <Ionicons 
            name={theme.mode === "dark" ? "sunny-outline" : "moon-outline"} 
            size={22} 
            color={theme.brand} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* PROFILE PREVIEW CARD */}
        <TouchableOpacity 
          style={[styles.profileCard, { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }]}
          onPress={() => navigation.navigate("VendorMyProfile")}
        >
          <Image
            source={{
              uri: vendor?.profilePhoto 
                ? `http://192.168.225.246:5000/${vendor.profilePhoto.replace(/\\/g, "/")}`
                : "https://i.pravatar.cc/150",
            }}
            style={[styles.avatar, { borderColor: theme.border }]}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: theme.text }]}>{vendor?.name}</Text>
            <Text style={[styles.role, { color: theme.subtitle }]} numberOfLines={1}>
              {vendor?.category?.name || "Service Provider"}
            </Text>
            {vendor?.status === "APPROVED" && (
              <View style={[styles.verifiedBadge, { backgroundColor: theme.mode === "dark" ? "#064E3B" : "#D1FAE5" }]}>
                <Ionicons name="checkmark-circle" size={12} color="#10B981" />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.subtitle} />
        </TouchableOpacity>

        {/* MENU SECTIONS */}
        {menuItems.map((section, sIndex) => (
          <View key={sIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.subtitle }]}>{section.section}</Text>
            <View style={[styles.menuList, { backgroundColor: theme.card, borderColor: theme.border }]}>
              {section.items.map((item, iIndex) => (
                <View key={iIndex}>
                  <TouchableOpacity 
                    style={styles.menuItem} 
                    onPress={() => navigation.navigate(item.route)}
                  >
                    <View style={[styles.iconBox, { backgroundColor: theme.mode === "dark" ? "#1E293B" : theme.surface }]}>
                      <Ionicons name={item.icon} size={20} color={item.color} />
                    </View>
                    <Text style={[styles.menuText, { color: theme.text }]}>{item.title}</Text>
                    <Ionicons name="chevron-forward" size={18} color={theme.border} />
                  </TouchableOpacity>
                  {iIndex < section.items.length - 1 && (
                    <View style={[styles.divider, { backgroundColor: theme.border }]} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* LOGOUT BUTTON */}
        <TouchableOpacity 
          style={[styles.logoutBtn, { borderColor: theme.danger }]} 
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={22} color={theme.danger} />
          <Text style={[styles.logoutText, { color: theme.danger }]}>Logout Account</Text>
        </TouchableOpacity>

        <Text style={[styles.versionText, { color: theme.subtitle }]}>Version 1.0.4</Text>
      </ScrollView>
    </SafeAreaView>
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
    paddingVertical: hp(15),
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: wp(20),
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  themeBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    padding: wp(20),
    paddingBottom: hp(40),
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp(16),
    borderRadius: 20,
    marginBottom: hp(24),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
  },
  profileInfo: {
    flex: 1,
    marginLeft: wp(16),
  },
  name: {
    fontSize: wp(17),
    fontWeight: "700",
  },
  role: {
    fontSize: wp(12),
    marginTop: 2,
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 6,
    alignSelf: "flex-start",
    gap: 4,
  },
  verifiedText: {
    color: "#10B981",
    fontSize: wp(10),
    fontWeight: "800",
    textTransform: "uppercase",
  },
  section: {
    marginBottom: hp(24),
  },
  sectionTitle: {
    fontSize: wp(13),
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: hp(10),
    marginLeft: wp(4),
  },
  menuList: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp(14),
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: wp(14),
  },
  menuText: {
    flex: 1,
    fontSize: wp(15),
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginHorizontal: wp(14),
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: hp(54),
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: "dashed",
    gap: 10,
    marginTop: hp(10),
  },
  logoutText: {
    fontSize: wp(15),
    fontWeight: "700",
  },
  versionText: {
    textAlign: "center",
    fontSize: wp(11),
    marginTop: hp(30),
    fontWeight: "600",
    opacity: 0.6,
  },
});
