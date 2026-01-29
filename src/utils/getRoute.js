import polyline from "@mapbox/polyline";

export const getRoute = async (from, to, key) => {
  try {
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${from.latitude},${from.longitude}&destination=${to.latitude},${to.longitude}&mode=driving&key=${key}`;
    const res = await fetch(url);
    const json = await res.json();

    if (json.status !== "OK") {
      console.error("❌ Google Directions API Error (Vendor):", json.status, json.error_message);
      return null;
    }

    if (!json.routes?.length) {
      console.log("⚠️ No routes found for vendor");
      return null;
    }

    const points = polyline.decode(json.routes[0].overview_polyline.points);

    return {
      coords: points.map(([lat, lng]) => ({
        latitude: lat,
        longitude: lng,
      })),
      duration: json.routes[0].legs[0].duration.text,
    };
  } catch (error) {
    console.error("❌ getRoute Vendor Error:", error);
    return null;
  }
};
