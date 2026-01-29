const iconMap = {
  // Main Categories
  "Painting & Wall Care": { name: "brush", type: "Ionicons" },
  "Masonry, Tiling & Flooring": { name: "construct", type: "Ionicons" },
  "Doors, Windows & Glass": { name: "door-open", type: "FontAwesome5" },
  "Smart Home & Security": { name: "shield-checkmark", type: "Ionicons" },
  "Safety Services": { name: "medical", type: "Ionicons" },
  "Pest Control": { name: "bug", type: "Ionicons" },
  "Gardening & Outdoor": { name: "leaf", type: "Ionicons" },
  "Moving & Shifting": { name: "truck", type: "FontAwesome5" },
  Plumbing: { name: "water", type: "Ionicons" },
  Electrical: { name: "flash", type: "Ionicons" },
  Cleaning: { name: "brush", type: "Ionicons" },
  "AC, HVAC & Appliances": { name: "air-conditioner", type: "MaterialCommunityIcons" },
  "Carpentry & Furniture": { name: "hammer", type: "FontAwesome5" },
  Painting: { name: "format-paint", type: "MaterialCommunityIcons" },
  Pest: { name: "bug", type: "Ionicons" },
  Gardening: { name: "leaf", type: "Ionicons" },
  "Beauty & Spa": { name: "spa", type: "MaterialIcons" },
  "Home Security": { name: "shield-checkmark", type: "Ionicons" },
  "Moving & Packing": { name: "truck", type: "FontAwesome5" },
  "Car Wash": { name: "car-sport", type: "Ionicons" },
  
  // Default fallback
  Default: { name: "options-outline", type: "Ionicons" },
};

export const getIconForCategory = (name) => {
  return iconMap[name] || iconMap.Default;
};
