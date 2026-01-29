import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { wp, hp } from "../../utils/layout";
import { Ionicons, FontAwesome5, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import AppInput from "../../components/inputs/AppInput";
import AppButton from "../../components/buttons/AppButton";
import ErrorBanner from "../../components/common/ErrorBanner";
import { AuthContext } from "../../context/AuthContext";
import { updateVendorBasicProfile } from "../../api/vendor.service";
import api from "../../api/api";
import { getIconForCategory } from "../../utils/IconMapper";

const IconComponent = ({ icon, color, size }) => {
  if (!icon) return <Ionicons name="options-outline" size={size} color={color} />;
  switch (icon.type) {
    case "Ionicons": return <Ionicons name={icon.name} size={size} color={color} />;
    case "FontAwesome5": return <FontAwesome5 name={icon.name} size={size} color={color} />;
    case "MaterialCommunityIcons": return <MaterialCommunityIcons name={icon.name} size={size} color={color} />;
    case "MaterialIcons": return <MaterialIcons name={icon.name} size={size} color={color} />;
    default: return <Ionicons name="options-outline" size={size} color={color} />;
  }
};

export default function VendorEditProfileScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { vendor, refreshVendor } = useContext(AuthContext);

  const [name, setName] = useState(vendor?.name || "");
  const [phone, setPhone] = useState(vendor?.phone || "");
  const [email, setEmail] = useState(vendor?.email || "");
  const [address, setAddress] = useState(vendor?.location?.address || "");

  // Category & Services
  const [mainCategory, setMainCategory] = useState(vendor?.category?.parent || null);
  const [subCategory, setSubCategory] = useState(vendor?.category || null);
  const [selectedServices, setSelectedServices] = useState(vendor?.services || []);

  const [mainCategories, setMainCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [availableServices, setAvailableServices] = useState([]);
  
  const [loadingCats, setLoadingCats] = useState(false);
  const [loadingSubCats, setLoadingSubCats] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchMainCategories();
    if (vendor?.category?.parent) {
       loadInitialHierarchy(vendor.category.parent, vendor.category._id);
    }
  }, []);

  const fetchMainCategories = async () => {
    try {
      setLoadingCats(true);
      const res = await api.get("/categories?parent=null");
      setMainCategories(res.data);
    } catch (err) {
      setError("Failed to load categories");
    } finally {
      setLoadingCats(false);
    }
  };

  const loadInitialHierarchy = async (parentId, subId) => {
      try {
          setLoadingSubCats(true);
          const resSub = await api.get(`/categories?parent=${parentId}`);
          setSubCategories(resSub.data);
          
          setLoadingServices(true);
          const resServ = await api.get(`/services?category=${subId}`);
          setAvailableServices(resServ.data);
      } catch (e) {
          console.log("Initial load error", e);
      } finally {
          setLoadingSubCats(false);
          setLoadingServices(false);
      }
  };

  const handleSelectMainCategory = async (selected) => {
    setMainCategory(selected);
    setSubCategory(null);
    setSubCategories([]);
    setSelectedServices([]);
    setAvailableServices([]);

    try {
      setLoadingSubCats(true);
      const res = await api.get(`/categories?parent=${selected._id}`);
      setSubCategories(res.data);
    } catch (err) {
      setError("Failed to load sub-categories");
    } finally {
      setLoadingSubCats(false);
    }
  };

  const handleSelectSubCategory = async (selected) => {
    setSubCategory(selected);
    setSelectedServices([]);

    try {
      setLoadingServices(true);
      const res = await api.get(`/services?category=${selected._id}`);
      setAvailableServices(res.data);
    } catch (err) {
      setError("Failed to load services");
    } finally {
      setLoadingServices(false);
    }
  };

  const handleSave = async () => {
    try {
      if (!name || !phone || !subCategory || selectedServices.length === 0) {
        setError("Name, Phone, Category and Services are required");
        return;
      }

      setIsSaving(true);
      setError(null);

      const updatePayload = {
        name,
        phone,
        email,
        address,
        category: subCategory._id,
        services: selectedServices.map(s => s._id)
      };

      await updateVendorBasicProfile(updatePayload);
      
      await refreshVendor();
      navigation.goBack();
    } catch (err) {
      console.log("UPDATE PROFILE ERROR:", err);
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === "dark" ? "light-content" : "dark-content"} />
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* HEADER */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <TouchableOpacity 
            style={[styles.iconBtn, { backgroundColor: theme.surface }]} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Edit Profile</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={styles.scrollContent}
        >
          <ErrorBanner message={error} />

          {/* BASIC INFORMATION */}
          <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Basic Information</Text>
            
            <AppInput 
              label="Full Name" 
              value={name} 
              onChangeText={setName} 
              icon={<Ionicons name="person-outline" size={20} color={theme.brand} />} 
              placeholderTextColor={theme.subtitle}
            />
            <AppInput 
              label="Email Address" 
              value={email} 
              onChangeText={setEmail} 
              icon={<Ionicons name="mail-outline" size={20} color={theme.brand} />} 
              placeholderTextColor={theme.subtitle}
            />
            <AppInput 
              label="Phone Number" 
              value={phone} 
              keyboardType="phone-pad" 
              onChangeText={setPhone} 
              icon={<Ionicons name="call-outline" size={20} color={theme.brand} />} 
              placeholderTextColor={theme.subtitle}
            />
            <AppInput 
              label="Business Location" 
              value={address} 
              onChangeText={setAddress} 
              icon={<Ionicons name="location-outline" size={20} color={theme.brand} />} 
              placeholderTextColor={theme.subtitle}
            />
          </View>

          {/* SERVICE CLASSIFICATION */}
          <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.mode === "dark" ? "#000" : "#64748B" }]}>
            <View style={styles.cardHeader}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>Service Category</Text>
              <View style={[styles.badge, { backgroundColor: theme.mode === "dark" ? "#1E1B16" : "#FFFBEB" }]}>
                <Ionicons name="shield-checkmark" size={12} color="#F59E0B" />
                <Text style={[styles.badgeText, { color: "#F59E0B" }]}>Requires Approval</Text>
              </View>
            </View>
            <Text style={[styles.cardSubtitle, { color: theme.subtitle }]}>
              Changes to your category or services will be visible after admin approval.
            </Text>
            
            <Text style={[styles.label, { color: theme.text }]}>Main Category</Text>
            <View style={styles.iconGrid}>
              {loadingCats ? (
                <ActivityIndicator color={theme.brand} style={{ padding: 20 }} />
              ) : (
                mainCategories.map((cat) => {
                  const icon = getIconForCategory(cat.name);
                  const isSelected = mainCategory?._id === cat._id;
                  return (
                    <TouchableOpacity 
                      key={cat._id} 
                      style={[
                        styles.gridItem, 
                        { backgroundColor: isSelected ? theme.surface : theme.card, borderColor: isSelected ? theme.brand : theme.border }
                      ]} 
                      onPress={() => handleSelectMainCategory(cat)}
                    >
                      <View style={[styles.iconCircle, { backgroundColor: isSelected ? theme.brand : theme.surface }]}>
                        <IconComponent icon={icon} color={isSelected ? "#fff" : theme.subtitle} size={22} />
                      </View>
                      <Text style={[styles.gridLabel, { color: isSelected ? theme.brand : theme.subtitle }]} numberOfLines={1}>{cat.name}</Text>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>

            {mainCategory && (
              <View style={[styles.subSection, { borderTopColor: theme.border }]}>
                <Text style={[styles.label, { color: theme.text }]}>Sub-Category</Text>
                {loadingSubCats ? (
                  <ActivityIndicator color={theme.brand} />
                ) : (
                  <View style={styles.chipRow}>
                    {subCategories.map((sub) => {
                      const isSelected = subCategory?._id === sub._id;
                      return (
                        <TouchableOpacity 
                          key={sub._id} 
                          style={[
                            styles.chip, 
                            { backgroundColor: isSelected ? theme.brand : theme.surface, borderColor: isSelected ? theme.brand : theme.border }
                          ]} 
                          onPress={() => handleSelectSubCategory(sub)}
                        >
                          <Text style={[styles.chipText, { color: isSelected ? "#fff" : theme.subtitle }]}>{sub.name}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>
            )}

            {subCategory && (
              <View style={[styles.subSection, { borderTopColor: theme.border }]}>
                <Text style={[styles.label, { color: theme.text }]}>Services Details</Text>
                {loadingServices ? (
                  <ActivityIndicator color={theme.brand} />
                ) : (
                  <View style={styles.servicesList}>
                    {availableServices.map((service) => {
                      const isSelected = selectedServices.some((s) => s._id === service._id);
                      return (
                        <TouchableOpacity 
                          key={service._id} 
                          style={[
                            styles.serviceItem, 
                            { backgroundColor: theme.surface, borderColor: isSelected ? theme.brand : theme.border }
                          ]} 
                          onPress={() => {
                            if (isSelected) {
                              setSelectedServices(selectedServices.filter((s) => s._id !== service._id));
                            } else {
                              setSelectedServices([...selectedServices, service]);
                            }
                          }}
                        >
                          <Ionicons 
                            name={isSelected ? "checkbox" : "square-outline"} 
                            size={22} 
                            color={isSelected ? theme.brand : theme.subtitle} 
                          />
                          <Text style={[styles.serviceLabel, { color: isSelected ? theme.text : theme.subtitle }]}>{service.title}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>
            )}
          </View>

          <View style={styles.footer}>
            <AppButton 
              title={isSaving ? "Updating Profile..." : "Update Profile"} 
              onPress={handleSave} 
              disabled={isSaving} 
              color={theme.brand}
            />
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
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
  card: {
    borderRadius: 24,
    padding: wp(20),
    marginBottom: hp(24),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(8),
  },
  cardTitle: {
    fontSize: wp(17),
    fontWeight: "800",
  },
  cardSubtitle: {
    fontSize: wp(12),
    lineHeight: 18,
    marginBottom: hp(20),
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: wp(10),
    fontWeight: "700",
  },
  label: {
    fontSize: wp(14),
    fontWeight: "700",
    marginBottom: hp(12),
    marginTop: hp(8),
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  gridItem: {
    width: (wp(360) - wp(40) - wp(24) - 24) / 3, // Calculated width for 3 items per row
    padding: 12,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1.5,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  gridLabel: {
    fontSize: wp(10),
    fontWeight: "700",
    textAlign: "center",
  },
  subSection: {
    marginTop: hp(24),
    borderTopWidth: 1,
    paddingTop: hp(16),
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  chipText: {
    fontSize: wp(12),
    fontWeight: "600",
  },
  servicesList: {
    gap: 10,
  },
  serviceItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  serviceLabel: {
    fontSize: wp(14),
    fontWeight: "600",
  },
  footer: {
    marginTop: hp(8),
  },
});
