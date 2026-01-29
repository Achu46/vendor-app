import api from "./api";

export const getVendorReviews = async (vendorId) => {
  const res = await api.get(`/reviews/vendor/${vendorId}`);
  return res.data;
};
