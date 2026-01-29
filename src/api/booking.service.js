import api from "./api";

/**
 * 🔹 Vendor: get available job requests
 * Backend: GET /api/bookings/vendor
 * status = SEARCHING_VENDOR
 */
export const getVendorBookings = async () => {
  const res = await api.get("/bookings/vendor");
  return res.data;
};

/**
 * 🔹 Vendor: accept a booking
 * Backend: PUT /api/bookings/:id/accept
 */
export const acceptBooking = async (bookingId) => {
  const res = await api.put(`/bookings/${bookingId}/accept`);
  return res.data;
};

/**
 * 🔹 Vendor: update booking status
 * Backend: PUT /api/bookings/:id/status
 */
export const updateBookingStatus = async (bookingId, status) => {
  const res = await api.put(`/bookings/${bookingId}/status`, { status });
  return res.data;
};

/**
 * 🔹 Vendor: cancel booking
 * Backend: PUT /api/bookings/:id/cancel
 */
export const cancelBooking = async (bookingId, reason) => {
  const res = await api.put(`/bookings/${bookingId}/cancel`, { reason });
  return res.data;
};

/**
 * 🔹 Vendor/User: get booking details by ID
 * Backend: GET /api/bookings/:id
 */
export const getBookingById = async (bookingId) => {
  const res = await api.get(`/bookings/${bookingId}`);
  return res.data;
};

export const getVendorActiveJob = async () => {
  const res = await api.get("/bookings/vendor/active");
  return res.data;
};
export const fetchBookingDetails = getBookingById;
