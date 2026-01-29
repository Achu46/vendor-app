import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthScreen from "../screens/auth/AuthScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import ResetPasswordScreen from "../screens/auth/ResetPasswordScreen";
import OtpVerificationScreen from "../screens/auth/OtpVerificationScreen";
import CreateNewPasswordScreen from "../screens/auth/CreateNewPasswordScreen";
import Onboard1 from "../screens/Onboard1";
import Onboard2 from "../screens/Onboard2";
import Onboard3 from "../screens/Onboard3";
import Onboard4 from "../screens/Onboard4";
import SplashScreen from "../screens/SplashScreen";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="Onboard1" component={Onboard1} />
      <Stack.Screen name="Onboard2" component={Onboard2} />
      <Stack.Screen name="Onboard3" component={Onboard3} />
      <Stack.Screen name="Onboard4" component={Onboard4} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="Otp" component={OtpVerificationScreen} />
      <Stack.Screen
        name="CreateNewPassword"
        component={CreateNewPasswordScreen}
      />
    </Stack.Navigator>
  );
}
