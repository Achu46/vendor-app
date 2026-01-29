export const vendorNotifications = [
  {
    section: "Today",
    data: [{ unread: true }, { unread: true }],
  },
  {
    section: "Yesterday",
    data: [{ unread: false }, { unread: false }],
  },
  {
    section: "April 17, 2024",
    data: [{ unread: false }, { unread: true }, { unread: false }],
  },
];

// 🔢 helper
export const getUnreadCount = () =>
  vendorNotifications.reduce(
    (total, section) => total + section.data.filter((n) => n.unread).length,
    0,
  );
