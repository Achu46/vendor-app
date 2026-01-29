import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import VendorHomeScreen from "../screens/vendor/VendorHomeScreen";
import VendorJobRequestsScreen from "../screens/vendor/VendorJobRequestsScreen";
// import VendorScheduleScreen from "../screens/vendor/VendorScheduleScreen";
// import VendorChatScreen from "../screens/vendor/VendorChatScreen";
import VendorProfileScreen from "../screens/vendor/VendorProfileScreen";
import FloatingTabBar from "../navigation/FloatingTabBar";

const Tab = createBottomTabNavigator();

export default function VendorTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={VendorHomeScreen} />
      <Tab.Screen name="Requests" component={VendorJobRequestsScreen} />
      {/* <Tab.Screen name="Schedule" component={VendorScheduleScreen} />
      <Tab.Screen name="Chat" component={VendorChatScreen} /> */}
      <Tab.Screen name="Profile" component={VendorProfileScreen} />
    </Tab.Navigator>
  );
}
