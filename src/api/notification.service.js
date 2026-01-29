import api from "./api";

/* Fetch vendor notifications */
export const getVendorNotifications = async () => {
  const res = await api.get("/notifications/vendor");
  return res.data;
};

/* Mark all as read */
export const markVendorNotificationsRead = async () => {
  const res = await api.put("/notifications/vendor/read");
  return res.data;
};
