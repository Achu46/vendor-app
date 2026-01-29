import { createContext, useEffect, useState } from "react";
import { getToken, saveToken, removeToken } from "../utils/storage";
import { setAuthToken } from "../api/api";
import { getVendorProfile, updateVendorLocation } from "../api/vendor.service";
import * as Location from "expo-location";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * 🔁 Runs ONCE when app starts
   */
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = await getToken();

        if (!token) {
          setLoading(false);
          return;
        }

        setAuthToken(token);

        const profile = await getVendorProfile();

        setVendor(profile);
        setIsAuthenticated(true);
      } catch (error) {
        await removeToken();
        setAuthToken(null);
        setVendor(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * 📍 LOCATION STREAMING
   */
  useEffect(() => {
    let subscription = null;

    if (isAuthenticated && vendor?.isOnline) {
      (async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;

        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 10000, // Every 10 seconds
            distanceInterval: 10,
          },
          async (location) => {
            try {
              const { latitude, longitude } = location.coords;
              await updateVendorLocation({ latitude, longitude });
              setVendor(prev => ({
                ...prev,
                location: {
                  ...prev.location,
                  coordinates: [longitude, latitude]
                }
              }));
            } catch (err) {
              console.log("Location stream error:", err);
            }
          }
        );
      })();
    }

    return () => {
      if (subscription) subscription.remove();
    };
  }, [isAuthenticated, vendor?.isOnline]);

  /**
   * ✅ LOGIN
   */
  const login = async (token) => {
    await saveToken(token); // 🔥 FIX #1
    setAuthToken(token);

    const profile = await getVendorProfile();

    setVendor(profile);
    setIsAuthenticated(true);
  };

  /**
   * 🔁 REFRESH VENDOR (IMPORTANT)
   * used after profile submission
   */
  const refreshVendor = async () => {
    try {
      const profile = await getVendorProfile();
      setVendor(profile);
    } catch (err) {
      console.log("REFRESH VENDOR ERROR:", err);
    }
  };

  const setVendorOnlineStatus = (isOnline) => {
    setVendor((prev) => ({
      ...prev,
      isOnline,
    }));
  };

  /**
   * ✅ LOGOUT
   */
  const logout = async () => {
    await removeToken();
    setAuthToken(null);
    setVendor(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        vendor,
        loading,
        login,
        logout,
        refreshVendor, // 🔥 FIX #2
        setVendorOnlineStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
