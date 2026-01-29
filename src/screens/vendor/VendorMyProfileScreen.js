import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../../context/AuthContext";

export default function VendorMyProfileScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { vendor } = useContext(AuthContext);

  const getStatusColor = (status) => {
    switch (status) {
      case "APPROVED": return "#10B981";
      case "PENDING": return "#F59E0B";
      case "REJECTED": return theme.danger;
      default: return theme.subtitle;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      
      {/* HEADER */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.iconBtn, { backgroundColor: theme.surface }]} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>My Profile</Text>
        <TouchableOpacity 
          style={[styles.iconBtn, { backgroundColor: theme.surface }]} 
          onPress={() => navigation.navigate("VendorEditProfile")}
        >
          <Ionicons name="create-outline" size={22} color={theme.brand} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* PROFILE HEADER CARD */}
        <View style={[styles.profileCard, { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }]}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ 
                uri: vendor?.profilePhoto 
                  ? `http://192.168.225.246:5000/${vendor.profilePhoto.replace(/\\/g, "/")}`
                  : "https://i.pravatar.cc/150?img=12" 
              }}
              style={[styles.avatar, { borderColor: theme.border }]}
            />
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(vendor?.status), borderColor: theme.card }]}>
               <Ionicons name={vendor?.status === "APPROVED" ? "checkmark" : "time"} size={12} color="#fff" />
            </View>
          </View>
          
          <Text style={[styles.nameText, { color: theme.text }]}>{vendor?.name}</Text>
          <Text style={[styles.emailText, { color: theme.subtitle }]}>{vendor?.email}</Text>
          
          <View style={[styles.categoryBadge, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.categoryText, { color: theme.brand }]}>
              {vendor?.category?.name || "Professional Vendor"}
            </Text>
          </View>
        </View>

        {/* INFO SECTION */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>General Information</Text>
          <View style={[styles.infoContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <InfoRow icon="call-outline" label="Phone Number" value={vendor?.phone} />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <InfoRow icon="location-outline" label="Location" value={vendor?.location?.address || "Address not set"} />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <InfoRow icon="business-outline" label="Vendor Type" value={vendor?.vendorType || "Individual"} />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <InfoRow icon="star-outline" label="Average Rating" value={`${vendor?.rating || 0} / 5.0`} />
          </View>
        </View>

        {/* SERVICES SECTION */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Services Provided</Text>
          <View style={styles.servicesGrid}>
            {vendor?.services?.map((s) => (
               <View key={s._id} style={[styles.serviceChip, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <Ionicons name="construct-outline" size={14} color={theme.brand} />
                  <Text style={[styles.serviceLabel, { color: theme.text }]}>{s.title}</Text>
               </View>
            ))}
            {(!vendor?.services || vendor.services.length === 0) && (
              <Text style={[styles.emptyText, { color: theme.subtitle }]}>No services listed.</Text>
            )}
          </View>
        </View>

        {/* PENDING UPDATES ALERT */}
        {vendor?.categoryStatus === "PENDING" && (
          <View style={[styles.pendingAlert, { backgroundColor: theme.mode === "dark" ? "#1E1B16" : "#FFFBEB", borderColor: theme.mode === "dark" ? "#453311" : "#FEF3C7" }]}>
            <Ionicons name="information-circle" size={22} color="#F59E0B" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.pendingTitle, { color: theme.mode === "dark" ? "#F59E0B" : "#92400E" }]}>Approval Pending</Text>
              <Text style={[styles.pendingDesc, { color: theme.mode === "dark" ? "#D97706" : "#B45309" }]}>Your category update request is currently under review by our admin team.</Text>
            </View>
          </View>
        )}

        <TouchableOpacity 
          style={[styles.mainEditBtn, { backgroundColor: theme.brand }]} 
          onPress={() => navigation.navigate("VendorEditProfile")}
        >
          <Text style={styles.mainEditBtnText}>Edit Profile</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const InfoRow = ({ icon, label, value }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <View style={styles.infoRow}>
      <View style={[styles.infoIconBox, { backgroundColor: theme.surface }]}>
        <Ionicons name={icon} size={20} color={theme.brand} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.infoLabel, { color: theme.subtitle }]}>{label}</Text>
        <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: wp(20),
    paddingVertical: hp(12),
    borderBottomWidth: 1,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: wp(18),
    fontWeight: "700",
  },
  scrollContent: {
    padding: wp(20),
    paddingBottom: hp(40),
  },
  profileCard: {
    borderRadius: 24,
    padding: wp(24),
    alignItems: "center",
    marginBottom: hp(24),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: hp(16),
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
  },
  statusBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  nameText: {
    fontSize: wp(22),
    fontWeight: "800",
  },
  emailText: {
    fontSize: wp(14),
    marginTop: 2,
  },
  categoryBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginTop: hp(16),
    borderWidth: 1,
  },
  categoryText: {
    fontSize: wp(13),
    fontWeight: "700",
  },
  section: {
    marginBottom: hp(24),
  },
  sectionTitle: {
    fontSize: wp(16),
    fontWeight: "700",
    marginBottom: hp(12),
    marginLeft: wp(4),
  },
  infoContainer: {
    borderRadius: 20,
    padding: wp(16),
    borderWidth: 1,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp(10),
    gap: 16,
  },
  infoIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    fontSize: wp(12),
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: wp(15),
    fontWeight: "600",
    marginTop: 2,
  },
  divider: {
    height: 1,
    width: "100%",
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  serviceChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  serviceLabel: {
    fontSize: wp(13),
    fontWeight: "600",
  },
  emptyText: {
    fontSize: wp(13),
    fontStyle: "italic",
  },
  pendingAlert: {
    flexDirection: "row",
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: hp(24),
  },
  pendingTitle: {
    fontSize: wp(15),
    fontWeight: "700",
  },
  pendingDesc: {
    fontSize: wp(13),
    marginTop: 2,
    lineHeight: 18,
  },
  mainEditBtn: {
    height: hp(56),
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  mainEditBtnText: {
    color: "#fff",
    fontSize: wp(16),
    fontWeight: "700",
  },
});
