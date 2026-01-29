import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  getVendorNotifications,
  markVendorNotificationsRead,
} from "../../api/notification.service";

export default function VendorNotificationsScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [tab, setTab] = useState("all");
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications =
    tab === "unread" ? notifications.filter((n) => !n.isRead) : notifications;

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await getVendorNotifications();
      setNotifications(data);
    } catch (err) {
      console.log("FETCH NOTIFICATION ERROR:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  const markAllRead = async () => {
    try {
      await markVendorNotificationsRead();
      fetchNotifications();
    } catch (err) {
      console.log("MARK READ ERROR:", err);
    }
  };

  const renderNotificationItem = ({ item }) => (
    <View style={[styles.notificationCard, { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }]}>
      <View style={[styles.iconContainer, { backgroundColor: theme.surface }]}>
        <MaterialCommunityIcons 
          name={item.title.toLowerCase().includes("job") ? "briefcase-outline" : "bell-outline"} 
          size={22} 
          color={theme.brand} 
        />
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.notificationHeader}>
          <Text style={[styles.itemTitle, { color: theme.text }]} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={[styles.itemTime, { color: theme.subtitle }]}>
            {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </Text>
        </View>
        <Text style={[styles.itemMsg, { color: theme.subtitle }]} numberOfLines={2}>
          {item.message}
        </Text>
      </View>
      {!item.isRead && <View style={[styles.unreadBadge, { backgroundColor: theme.brand }]} />}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      
      {/* HEADER */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.backBtn, { backgroundColor: theme.surface }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Notifications</Text>
        <TouchableOpacity 
          style={[styles.readBtn, { backgroundColor: theme.surface }]}
          onPress={markAllRead}
        >
          <MaterialCommunityIcons name="check-all" size={20} color={theme.brand} />
        </TouchableOpacity>
      </View>

      {/* TABS */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          onPress={() => setTab("all")}
          style={[
            styles.tab,
            { backgroundColor: tab === "all" ? theme.brand : theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.tabText, { color: tab === "all" ? "#fff" : theme.subtitle }]}>
            All ({notifications.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab("unread")}
          style={[
            styles.tab,
            { backgroundColor: tab === "unread" ? theme.brand : theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.tabText, { color: tab === "unread" ? "#fff" : theme.subtitle }]}>
            Unread ({unreadCount})
          </Text>
        </TouchableOpacity>
      </View>

      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.brand} />
          <Text style={[styles.loadingText, { color: theme.subtitle }]}>Loading updates...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredNotifications}
          keyExtractor={(item) => item._id}
          renderItem={renderNotificationItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.brand} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={[styles.emptyIconBox, { backgroundColor: theme.surface }]}>
                <Ionicons name="notifications-off-outline" size={60} color={theme.subtitle} />
              </View>
              <Text style={[styles.emptyTitle, { color: theme.text }]}>Stay Informed</Text>
              <Text style={[styles.emptySubtitle, { color: theme.subtitle }]}>
                We'll notify you here about new job requests, payments, and account updates.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp(20),
    paddingVertical: hp(12),
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  readBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: wp(18),
    fontWeight: "800",
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: wp(20),
    paddingVertical: hp(16),
    gap: 12,
  },
  tab: {
    paddingVertical: hp(8),
    paddingHorizontal: wp(20),
    borderRadius: 14,
    borderWidth: 1,
  },
  tabText: {
    fontSize: wp(13),
    fontWeight: "700",
  },
  list: {
    paddingHorizontal: wp(20),
    paddingBottom: hp(40),
  },
  notificationCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: wp(16),
    borderRadius: 20,
    marginBottom: hp(16),
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    position: "relative",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: wp(16),
  },
  contentContainer: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: wp(15),
    fontWeight: "700",
    maxWidth: wp(160),
  },
  itemTime: {
    fontSize: wp(11),
    fontWeight: "600",
  },
  itemMsg: {
    fontSize: wp(13),
    lineHeight: 18,
  },
  unreadBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: wp(14),
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: hp(80),
  },
  emptyIconBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp(24),
  },
  emptyTitle: {
    fontSize: wp(20),
    fontWeight: "800",
    marginBottom: hp(8),
  },
  emptySubtitle: {
    fontSize: wp(14),
    textAlign: "center",
    paddingHorizontal: wp(50),
    lineHeight: 20,
  },
});
