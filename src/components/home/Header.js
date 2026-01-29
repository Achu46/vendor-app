import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal
} from "react-native";
import { useContext, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { AuthContext } from "../../context/AuthContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NotificationContext } from "../../context/NotificationContext";
import { updateVendorAvailability } from "../../api/vendor.service";

const BASE_URL = "http://192.168.225.246:5000";

export default function Header({ isOverBrand }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { vendor, setVendorOnlineStatus } = useContext(AuthContext);
  const { unreadCount } = useContext(NotificationContext);
  const navigation = useNavigation();
  const [showStatusModal, setShowStatusModal] = useState(false);

  const avatarUri = vendor?.profilePhoto
    ? `${BASE_URL}/${vendor.profilePhoto.replace(/\\/g, "/")}`
    : "https://i.pravatar.cc/150?img=12";

  const textColor = isOverBrand ? "#fff" : theme.text;
  const subtitleColor = isOverBrand ? "rgba(255,255,255,0.8)" : theme.subtitle;

  return (
    <View style={styles.container}>
      {/* LEFT */}
      <View style={styles.left}>
        <View style={[styles.avatarWrapper, { borderColor: isOverBrand ? "rgba(255,255,255,0.3)" : theme.border }]}>
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
            <View style={[styles.onlineDot, { backgroundColor: vendor?.isOnline ? "#2ECC71" : "#E53935" }]} />
        </View>

        <View>
          <Text style={[styles.name, { color: textColor }]}>
            Hi, {vendor?.name?.split(' ')[0] || "Vendor"} 👋
          </Text>

          <Text style={[styles.location, { color: subtitleColor }]} numberOfLines={1}>
            {vendor?.location?.address || (vendor?.status === "APPROVED" ? "Available for jobs" : "Waiting for approval")}
          </Text>
        </View>
      </View>

      {/* RIGHT */}
      <View style={styles.actions}>
        {/* 🔔 NOTIFICATION */}
        <TouchableOpacity
          style={[styles.icon, { backgroundColor: isOverBrand ? "rgba(255,255,255,0.2)" : theme.surface }]}
          onPress={() => navigation.navigate("VendorNotifications")}
        >
          <Ionicons name="notifications-outline" size={20} color={textColor} />

          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.icon, { backgroundColor: isOverBrand ? "rgba(255,255,255,0.2)" : theme.surface }]}
          onPress={() => setShowStatusModal(true)}
        >
          <Ionicons
            name={vendor?.isOnline ? "cloud-done-outline" : "cloud-offline-outline"}
            size={20}
            color={textColor}
          />
        </TouchableOpacity>
      </View>

      <Modal transparent animationType="fade" visible={showStatusModal}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: theme.card }]}>
            <View style={[styles.modalIconBox, { backgroundColor: vendor?.isOnline ? "#E8F5E9" : "#FFEBEE" }]}>
                <Ionicons 
                    name={vendor?.isOnline ? "power" : "flash-outline"} 
                    size={32} 
                    color={vendor?.isOnline ? "#2ECC71" : "#E53935"} 
                />
            </View>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              {vendor?.isOnline ? "Go Offline?" : "Go Online?"}
            </Text>

            <Text style={[styles.modalText, { color: theme.subtitle }]}>
              {vendor?.isOnline
                ? "You will stop receiving new job requests until you come back online."
                : "Coming online will allow customers to see you and send new job requests."}
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: theme.surface }]} onPress={() => setShowStatusModal(false)}>
                <Text style={{ color: theme.text, fontWeight: "600" }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: vendor?.isOnline ? "#E53935" : "#2ECC71" }]}
                onPress={async () => {
                  const newStatus = !vendor.isOnline;
                  await updateVendorAvailability(newStatus);
                  setVendorOnlineStatus(newStatus);
                  setShowStatusModal(false);
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>
                    {vendor?.isOnline ? "Go Offline" : "Go Online"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(20),
    paddingTop: hp(15),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarWrapper: {
    padding: 2,
    borderWidth: 1,
    borderRadius: 25,
    position: "relative",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },
  name: {
    fontSize: wp(16),
    fontWeight: "800",
  },
  location: {
    fontSize: wp(11),
    fontWeight: "500",
    maxWidth: wp(180),
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#F43F5E",
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: "#fff",
  },
  badgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "900",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: wp(30),
  },
  modalCard: {
    width: "100%",
    padding: wp(24),
    borderRadius: 30,
    alignItems: "center",
  },
  modalIconBox: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp(20),
  },
  modalTitle: {
    fontSize: wp(20),
    fontWeight: "800",
    marginBottom: hp(10),
  },
  modalText: {
    fontSize: wp(14),
    textAlign: "center",
    lineHeight: hp(20),
    marginBottom: hp(24),
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  modalBtn: {
    flex: 1,
    height: hp(50),
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
