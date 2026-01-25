import asyncHandler from "express-async-handler";
import Temple from "../models/Temple.js";
import axios from "axios";

// --- HELPER 1: Haversine Distance (km) ---
const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};

// --- HELPER 2: Fetch Live from OSM (OpenStreetMap) ---
const fetchLiveOSM = async (lat, lng) => {
  try {
    console.log(`🌍 Fetching live OSM data for: ${lat}, ${lng}`);
    const query = `
      [out:json];
      node["amenity"="place_of_worship"]["religion"="hindu"](around:5000,${lat},${lng});
      out;
    `;
    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(
      query
    )}`;
    const response = await axios.get(url, { timeout: 8000 });

    if (!response.data.elements) return [];

    return response.data.elements
      .filter((el) => el.tags && el.tags.name)
      .map((el) => ({
        name: el.tags.name,
        lat: el.lat,
        lng: el.lon,
        source: "OSM",
      }));
  } catch (error) {
    console.error("OSM Fetch Failed:", error.message);
    return [];
  }
};

// --- MAIN CONTROLLER ---
const generatePlan = asyncHandler(async (req, res) => {
  const { userLat, userLng } = req.body;
  const startLocation = { lat: Number(userLat), lng: Number(userLng) };

  // STEP 1: Try MongoDB (Stored Data)
  let temples = await Temple.find();
  let source = "Database";

  // STEP 2: If DB Empty -> Fallback to OSM (Live Data)
  if (!temples || temples.length === 0) {
    console.log("⚠️ DB Empty. Switching to OSM Fallback...");
    const osmTemples = await fetchLiveOSM(startLocation.lat, startLocation.lng);

    if (osmTemples.length > 0) {
      await Temple.insertMany(osmTemples);
      temples = await Temple.find();
      source = "OSM (Live)";
    } else {
      res.status(404);
      throw new Error("No temples found nearby (DB empty & OSM failed).");
    }
  }

  // STEP 3: Algorithm (Pure Distance Optimization)
  let locations = temples.map((t) => ({
    name: t.name,
    lat: t.lat,
    lng: t.lng,
    visited: false,
  }));

  let route = [];
  let currentLocation = startLocation;

  while (locations.some((l) => !l.visited)) {
    let nearestIndex = -1;
    let minDist = Infinity;

    // Find nearest unvisited temple
    locations.forEach((loc, index) => {
      if (!loc.visited) {
        const d = getDistance(
          currentLocation.lat,
          currentLocation.lng,
          loc.lat,
          loc.lng
        );
        // Only look for temples within 50km radius
        if (d < 50 && d < minDist) {
          minDist = d;
          nearestIndex = index;
        }
      }
    });

    if (nearestIndex === -1) break;

    const nextStop = locations[nearestIndex];

    // Add to Route
    route.push({
      temple: { name: nextStop.name, lat: nextStop.lat, lng: nextStop.lng },
      distance: Number(minDist.toFixed(2)),
    });

    currentLocation = { lat: nextStop.lat, lng: nextStop.lng };
    locations[nearestIndex].visited = true;
  }

  res.json({
    route,
    source: source,
  });
});

export { generatePlan };
