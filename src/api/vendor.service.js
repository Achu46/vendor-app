import api from "./api";

/**
 * Returns logged-in vendor profile
 * Backend: GET /api/vendors/me
 */
export const getVendorProfile = async () => {
  const res = await api.get("/vendors/me");
  return res.data;
};

export const fetchCategories = (parent) => {
  const url = parent ? `/categories?parent=${parent}` : "/categories";
  return api.get(url);
};

export const submitVendorProfile = async (formData) => {
  const res = await api.put("/vendors/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    transformRequest: (data) => data, // Essential for some axios versions in RN
  });

  return res.data;
};

export const updateVendorAvailability = async (isOnline) => {
  const res = await api.put("/vendors/availability", { isOnline });
  return res.data;
};

export const updateVendorBasicProfile = async (data) => {
  const res = await api.put("/vendors/basic-profile", data);
  return res.data;
};

export const updateVendorLocation = async (coords) => {
  const res = await api.put("/vendors/location", coords);
  return res.data;
};
