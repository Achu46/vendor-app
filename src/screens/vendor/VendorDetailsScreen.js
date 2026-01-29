import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useContext, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";

import api from "../../api/api";
import { submitVendorProfile } from "../../api/vendor.service";
import { getIconForCategory } from "../../utils/IconMapper";
import { ThemeContext } from "../../theme/ThemeContext";
import { AuthContext } from "../../context/AuthContext";
import { wp, hp } from "../../utils/layout";
import AppInput from "../../components/inputs/AppInput";
import AppButton from "../../components/buttons/AppButton";
import ErrorBanner from "../../components/common/ErrorBanner";

const IconComponent = ({ icon, color, size }) => {
  if (!icon) return <Ionicons name="options-outline" size={size} color={color} />;
  switch (icon.type) {
    case "Ionicons":
      return <Ionicons name={icon.name} size={size} color={color} />;
    case "FontAwesome5":
      return <FontAwesome5 name={icon.name} size={size} color={color} />;
    case "MaterialCommunityIcons":
      return <MaterialCommunityIcons name={icon.name} size={size} color={color} />;
    case "MaterialIcons":
      return <MaterialIcons name={icon.name} size={size} color={color} />;
    default:
      return <Ionicons name="options-outline" size={size} color={color} />;
  }
};

export default function VendorDetailsScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { refreshVendor, vendor } = useContext(AuthContext);

  // Form States
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [name, setName] = useState(vendor?.name || "");
  const [email, setEmail] = useState(vendor?.email || "");
  const [phone, setPhone] = useState(vendor?.phone || "");
  const [vendorType, setVendorType] = useState("INDIVIDUAL");

  // Category & Services
  const [mainCategory, setMainCategory] = useState(null);
  const [subCategory, setSubCategory] = useState(null);
  const [services, setServices] = useState([]);

  const [mainCategories, setMainCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [availableServices, setAvailableServices] = useState([]);
  
  const [loadingCats, setLoadingCats] = useState(false);
  const [loadingSubCats, setLoadingSubCats] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);

  // Docs
  const [aadhaar, setAadhaar] = useState("");
  const [pan, setPan] = useState("");
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);

  const [companyName, setCompanyName] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [gstin, setGstin] = useState("");
  const [gstFile, setGstFile] = useState(null);

  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMainCategories();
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

  const handleSelectMainCategory = async (selected) => {
    setMainCategory(selected);
    setSubCategory(null);
    setSubCategories([]);
    setServices([]);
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
    setServices([]);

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

  const pickProfilePhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) setProfilePhoto(result.assets[0]);
  };

  const pickDocument = async (setter) => {
    const result = await DocumentPicker.getDocumentAsync({
      type: ["image/*", "application/pdf"],
      multiple: false,
    });
    if (!result.canceled && result.assets?.length > 0) {
      setter(result.assets[0]);
    }
  };

  const appendFile = (formData, field, file) => {
    if (!file) return;
    const uri = file.uri;
    const name = file.name || file.fileName || uri.split("/").pop() || `${field}.jpg`;
    let type = file.mimeType || file.type;
    if (!type || type === "image" || type === "success") {
        const ext = name.split(".").pop().toLowerCase();
        if (ext === "pdf") type = "application/pdf";
        else if (ext === "png") type = "image/png";
        else type = "image/jpeg";
    }
    formData.append(field, {
      uri: Platform.OS === "android" ? uri : uri.replace("file://", ""),
      name,
      type,
    });
  };

  const handleSubmit = async () => {
    try {
      if (!name || !phone || !subCategory) {
        setError("Please fill all required fields (Name, Phone, Category)");
        return;
      }
      if (vendorType === "INDIVIDUAL" && (!aadhaar || !pan || !aadhaarFile || !panFile)) {
        setError("Please upload Aadhaar & PAN details");
        return;
      }
      if (vendorType === "COMPANY" && (!companyName || !companyAddress || !gstin || !gstFile)) {
        setError("Please complete company details");
        return;
      }

      setError(null);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("vendorType", vendorType);
      formData.append("category", subCategory._id);
      formData.append("services", JSON.stringify(services.map((s) => s._id)));
      
      appendFile(formData, "profilePhoto", profilePhoto);

      if (vendorType === "INDIVIDUAL") {
        formData.append("aadhaarNumber", aadhaar);
        formData.append("panNumber", pan);
        appendFile(formData, "aadhaarFile", aadhaarFile);
        appendFile(formData, "panFile", panFile);
      } else {
        formData.append("companyName", companyName);
        formData.append("companyAddress", companyAddress);
        formData.append("gstinNumber", gstin);
        appendFile(formData, "gstCertificate", gstFile);
      }

      await submitVendorProfile(formData);
      alert("Success! Your profile is submitted for approval.");
      await refreshVendor();
      navigation.replace("WaitingApproval");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <Header title="Complete Profile" subtitle="Setup your professional business account" />
          
          <ErrorBanner message={error} />

          {/* 📸 Profile Photo Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Profile Photo</Text>
            <TouchableOpacity style={styles.photoContainer} onPress={pickProfilePhoto}>
              {profilePhoto ? (
                <Image source={{ uri: profilePhoto.uri }} style={styles.fullImage} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Ionicons name="camera" size={32} color="#94A3B8" />
                  <Text style={styles.photoHint}>Tap to upload</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* 📝 Basic Information Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Contact Details</Text>
            <AppInput label="Full Name" value={name} onChangeText={setName} icon={<Ionicons name="person-outline" size={20} color="#64748B" />} />
            <AppInput label="Email Address" value={email} onChangeText={setEmail} icon={<Ionicons name="mail-outline" size={20} color="#64748B" />} />
            <AppInput label="Phone Number" value={phone} keyboardType="phone-pad" onChangeText={setPhone} icon={<Ionicons name="call-outline" size={20} color="#64748B" />} />
          </View>

          {/* 🏷️ Category Selection Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>What do you offer?</Text>
            <Text style={styles.cardSubtitle}>Select your primary business category</Text>
            
            <View style={styles.iconGrid}>
              {loadingCats ? <ActivityIndicator color="#2563EB" /> : mainCategories.map((cat) => {
                const icon = getIconForCategory(cat.name);
                const isSelected = mainCategory?._id === cat._id;
                return (
                  <TouchableOpacity key={cat._id} 
                    style={[styles.gridItem, isSelected && styles.gridItemSelected]} 
                    onPress={() => handleSelectMainCategory(cat)}>
                    <View style={[styles.iconCircle, { backgroundColor: isSelected ? "#DBEAFE" : "#F1F5F9" }]}>
                      <IconComponent icon={icon} color={isSelected ? "#2563EB" : "#64748B"} size={22} />
                    </View>
                    <Text style={[styles.gridLabel, isSelected && styles.gridLabelSelected]} numberOfLines={2}>{cat.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {mainCategory && (
              <View style={styles.subContainer}>
                <Text style={styles.innerTitle}>Sub-Category</Text>
                {loadingSubCats ? <ActivityIndicator color="#2563EB" /> : (
                  <View style={styles.chipRow}>
                    {subCategories.map((sub) => {
                      const isSelected = subCategory?._id === sub._id;
                      return (
                        <TouchableOpacity key={sub._id} 
                          style={[styles.chip, isSelected && styles.chipSelected]} 
                          onPress={() => handleSelectSubCategory(sub)}>
                          <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{sub.name}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>
            )}

            {subCategory && (
              <View style={styles.subContainer}>
                <Text style={styles.innerTitle}>Select Services</Text>
                {loadingServices ? <ActivityIndicator color="#2563EB" /> : (
                  availableServices.map((service) => {
                    const isSelected = services.some((s) => s._id === service._id);
                    return (
                      <TouchableOpacity key={service._id} 
                        style={[styles.serviceRow, isSelected && styles.serviceSelected]} 
                        onPress={() => isSelected 
                          ? setServices(services.filter((s) => s._id !== service._id)) 
                          : setServices([...services, service])}>
                        <Ionicons name={isSelected ? "checkbox" : "square-outline"} size={20} color={isSelected ? "#2563EB" : "#94A3B8"} />
                        <Text style={[styles.serviceLabel, isSelected && styles.serviceLabelSelected]}>{service.title}</Text>
                      </TouchableOpacity>
                    );
                  })
                )}
              </View>
            )}
          </View>

          {/* 💼 Business Type Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Business Type</Text>
            <View style={styles.toggleContainer}>
              <TouchableOpacity style={[styles.toggleOption, vendorType === "INDIVIDUAL" && styles.toggleActive]} onPress={() => setVendorType("INDIVIDUAL")}>
                <Ionicons name="person" size={18} color={vendorType === "INDIVIDUAL" ? "#fff" : "#64748B"} />
                <Text style={[styles.toggleText, vendorType === "INDIVIDUAL" && styles.toggleTextActive]}>Individual</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.toggleOption, vendorType === "COMPANY" && styles.toggleActive]} onPress={() => setVendorType("COMPANY")}>
                <Ionicons name="business" size={18} color={vendorType === "COMPANY" ? "#fff" : "#64748B"} />
                <Text style={[styles.toggleText, vendorType === "COMPANY" && styles.toggleTextActive]}>Company</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 📄 Documents Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Verification Documents</Text>
            {vendorType === "INDIVIDUAL" ? (
              <>
                <AppInput label="Aadhaar Number" value={aadhaar} onChangeText={setAadhaar} icon={<FontAwesome5 name="id-card" size={16} color="#64748B" />} />
                <DocUpload label="Aadhaar Card Copy" picked={aadhaarFile} onPress={() => pickDocument(setAadhaarFile)} />
                <AppInput label="PAN Number" value={pan} onChangeText={setPan} icon={<FontAwesome5 name="id-badge" size={16} color="#64748B" />} />
                <DocUpload label="PAN Card Copy" picked={panFile} onPress={() => pickDocument(setPanFile)} />
              </>
            ) : (
              <>
                <AppInput label="Company Name" value={companyName} onChangeText={setCompanyName} icon={<Ionicons name="business-outline" size={20} color="#64748B" />} />
                <AppInput label="Company Address" value={companyAddress} onChangeText={setCompanyAddress} icon={<Ionicons name="location-outline" size={20} color="#64748B" />} />
                <AppInput label="GSTIN" value={gstin} onChangeText={setGstin} icon={<FontAwesome5 name="file-invoice" size={16} color="#64748B" />} />
                <DocUpload label="GST Certificate" picked={gstFile} onPress={() => pickDocument(setGstFile)} />
              </>
            )}
          </View>

          <View style={styles.footer}>
            <AppButton title="Submit Application" onPress={handleSubmit} />
            <Text style={styles.disclaimer}>By submitting, you agree to our Terms of Service</Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const Header = ({ title, subtitle }) => (
  <View style={styles.header}>
    <Text style={styles.headerTitle}>{title}</Text>
    <Text style={styles.headerSubtitle}>{subtitle}</Text>
  </View>
);

const DocUpload = ({ label, picked, onPress }) => (
  <TouchableOpacity style={[styles.docBox, picked && styles.docBoxPicked]} onPress={onPress}>
    <View style={styles.docInner}>
       <Ionicons name={picked ? "checkmark-circle" : "cloud-upload"} size={24} color={picked ? "#10B981" : "#64748B"} />
       <View>
          <Text style={styles.docLabel}>{label}</Text>
          <Text style={styles.docStatus}>{picked ? picked.name : "Select JPG or PDF"}</Text>
       </View>
    </View>
    <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  scrollContent: { padding: wp(16), paddingBottom: hp(40) },
  header: { marginBottom: hp(24) },
  headerTitle: { fontSize: wp(24), fontWeight: "800", color: "#1E293B" },
  headerSubtitle: { fontSize: wp(14), color: "#64748B", marginTop: 4 },
  
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: wp(16),
    marginBottom: hp(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: { fontSize: wp(16), fontWeight: "700", color: "#334155", marginBottom: 4 },
  cardSubtitle: { fontSize: wp(12), color: "#94A3B8", marginBottom: hp(16) },

  photoContainer: {
    height: 140,
    width: 140,
    borderRadius: 70,
    backgroundColor: "#F1F5F9",
    alignSelf: "center",
    marginTop: hp(10),
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderStyle: "dashed",
  },
  photoPlaceholder: { flex: 1, justifyContent: "center", alignItems: "center" },
  photoHint: { fontSize: wp(11), color: "#94A3B8", marginTop: 4 },
  fullImage: { width: "100%", height: "100%" },

  iconGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" },
  gridItem: {
    width: "30%",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#F1F5F9",
  },
  gridItemSelected: { borderColor: "#2563EB", backgroundColor: "#EFF6FF" },
  iconCircle: { width: 44, height: 44, borderRadius: 22, justifyContent: "center", alignItems: "center", marginBottom: 8 },
  gridLabel: { fontSize: wp(10), color: "#475569", textAlign: "center", fontWeight: "600" },
  gridLabelSelected: { color: "#1E40AF" },

  subContainer: { marginTop: hp(20), borderTopWidth: 1, borderTopColor: "#F1F5F9", paddingTop: hp(16) },
  innerTitle: { fontSize: wp(14), fontWeight: "700", color: "#475569", marginBottom: 12 },
  
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#F1F5F9", borderWidth: 1, borderColor: "#E2E8F0" },
  chipSelected: { backgroundColor: "#2563EB", borderColor: "#2563EB" },
  chipText: { fontSize: wp(12), color: "#64748B", fontWeight: "600" },
  chipTextSelected: { color: "#fff" },

  serviceRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 14, 
    backgroundColor: "#F8FAFC", 
    borderRadius: 12, 
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    gap: 12
  },
  serviceSelected: { borderColor: "#2563EB", backgroundColor: "#EFF6FF" },
  serviceLabel: { fontSize: wp(13), color: "#475569" },
  serviceLabelSelected: { color: "#1E40AF", fontWeight: "600" },

  toggleContainer: { flexDirection: "row", backgroundColor: "#F1F5F9", padding: 4, borderRadius: 12, marginTop: hp(8) },
  toggleOption: { flex: 1, flexDirection: "row", gap: 8, paddingVertical: 12, justifyContent: "center", alignItems: "center", borderRadius: 8 },
  toggleActive: { backgroundColor: "#2563EB", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  toggleText: { fontSize: wp(13), color: "#64748B", fontWeight: "600" },
  toggleTextActive: { color: "#fff" },

  docBox: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    padding: 16, 
    backgroundColor: "#F8FAFC", 
    borderRadius: 12, 
    marginTop: hp(12),
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  docBoxPicked: { borderColor: "#10B981", backgroundColor: "#F0FDF4" },
  docInner: { flexDirection: "row", alignItems: "center", gap: 14 },
  docLabel: { fontSize: wp(13), fontWeight: "700", color: "#334155" },
  docStatus: { fontSize: wp(11), color: "#94A3B8", marginTop: 2 },

  footer: { marginTop: hp(24), alignItems: "center" },
  disclaimer: { fontSize: wp(11), color: "#94A3B8", marginTop: hp(16), textAlign: "center" },
});
