import { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, ActivityIndicator, Text } from "react-native";

import { AuthContext } from "../context/AuthContext";

import AuthStack from "./AuthStack";
import VendorTabNavigator from "./VendorTabNavigator";
import VendorDetailsScreen from "../screens/vendor/VendorDetailsScreen";
import WaitingApprovalScreen from "../screens/vendor/WaitingApprovalScreen";
import VendorNotificationsScreen from "../screens/vendor/VendorNotificationsScreen";
import VendorJobDetailsScreen from "../screens/vendor/VendorJobDetailsScreen";
import VendorEditProfileScreen from "../screens/vendor/VendorEditProfileScreen";
import VendorTrackingScreen from "../screens/vendor/VendorTrackingScreen";
import VendorMyProfileScreen from "../screens/vendor/VendorMyProfileScreen";
import VendorPaymentsScreen from "../screens/vendor/VendorPaymentsScreen";
import VendorEarningsScreen from "../screens/vendor/VendorEarningsScreen";
import VendorSettingsScreen from "../screens/vendor/VendorSettingsScreen";
import VendorChangePasswordScreen from "../screens/vendor/VendorChangePasswordScreen";
import VendorHelpCenterScreen from "../screens/vendor/VendorHelpCenterScreen";
import VendorTermsPrivacyScreen from "../screens/vendor/VendorTermsPrivacyScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isAuthenticated, vendor, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* NOT LOGGED IN */}
      {!isAuthenticated && <Stack.Screen name="Auth" component={AuthStack} />}

      {/* LOGGED IN BUT PROFILE NOT COMPLETED */}
      {isAuthenticated && vendor && !vendor.profileCompleted && (
        <Stack.Screen name="VendorDetails" component={VendorDetailsScreen} />
      )}

      {/* PROFILE COMPLETED BUT NOT APPROVED */}
      {isAuthenticated &&
        vendor &&
        vendor.profileCompleted &&
        vendor.status !== "APPROVED" && (
          <Stack.Screen
            name="WaitingApproval"
            component={WaitingApprovalScreen}
          />
        )}

      {/* APPROVED VENDOR */}
      {isAuthenticated &&
        vendor &&
        vendor.profileCompleted &&
        vendor.status === "APPROVED" && (
          <>
            <Stack.Screen name="VendorTabs" component={VendorTabNavigator} />

            {/* DETAILS SCREENS */}
            <Stack.Screen
              name="VendorJobDetailsScreen"
              component={VendorJobDetailsScreen}
            />

            <Stack.Screen
              name="VendorNotifications"
              component={VendorNotificationsScreen}
            />

            <Stack.Screen
              name="VendorMyProfile"
              component={VendorMyProfileScreen}
            />
            <Stack.Screen
              name="VendorEditProfile"
              component={VendorEditProfileScreen}
            />
            <Stack.Screen
              name="VendorPayments"
              component={VendorPaymentsScreen}
            />
            <Stack.Screen
              name="VendorEarnings"
              component={VendorEarningsScreen}
            />
            <Stack.Screen
              name="VendorSettings"
              component={VendorSettingsScreen}
            />
            <Stack.Screen
              name="VendorChangePassword"
              component={VendorChangePasswordScreen}
            />
            <Stack.Screen
              name="VendorHelpCenter"
              component={VendorHelpCenterScreen}
            />
            <Stack.Screen
              name="VendorTermsPrivacy"
              component={VendorTermsPrivacyScreen}
            />
            <Stack.Screen
              name="VendorTracking"
              component={VendorTrackingScreen}
            />
          </>
        )}
    </Stack.Navigator>
  );
}
