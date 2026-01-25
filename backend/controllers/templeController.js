import asyncHandler from "express-async-handler";
import axios from "axios";
import Temple from "../models/Temple.js";
import templesList from "../data/templesList.js"; // Ensure you created this file in Step 1

// --- HELPER: Fetch from OpenStreetMap (Live Data) ---
const fetchTemplesFromOSM = async (lat, lng, radius = 5000) => {
  try {
    console.log(`🌍 Fetching live OSM data...`);
    const query = `
      [out:json];
      node["amenity"="place_of_worship"]["religion"="hindu"](around:${radius},${lat},${lng});
      out;
    `;
    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(
      query
    )}`;
    const response = await axios.get(url, { timeout: 10000 });

    if (!response.data?.elements) return [];

    // Format OSM data to match our Database Schema
    return response.data.elements
      .filter((el) => el.tags?.name) // Only keep named temples
      .map((el) => ({
        name: el.tags.name,
        lat: el.lat,
        lng: el.lon,
        baseTime: 30, // Default visit time
        location: "Detected Area",
        source: "OSM (Live)",
      }));
  } catch (err) {
    console.error("OSM Error:", err.message);
    return [];
  }
};

// --- CONTROLLER 1: Seed Database (Hardcoded Data) ---
// @route POST /api/temples/seed
const seedTemples = asyncHandler(async (req, res) => {
  // 1. Clear existing data to prevent duplicates
  await Temple.deleteMany({});

  // 2. Insert the Top 50 Hardcoded list
  await Temple.insertMany(templesList);

  res.status(201).json({
    success: true,
    message: "✅ Database seeded with Top 50 Temples!",
    count: templesList.length,
  });
});

// --- CONTROLLER 2: Get Nearby Temples (Hybrid Logic) ---
// @route POST /api/temples/nearby
const getNearbyTemples = asyncHandler(async (req, res) => {
  const { userLat, userLng } = req.body;

  if (!userLat || !userLng) {
    res.status(400);
    throw new Error("Latitude and Longitude required");
  }

  // STEP 1: Check Database First (The Hardcoded/Seeded Data)
  // We check if we have ANY temples in the DB.
  // (In a real app, you'd use geospatial query, but for this project, checking existence is enough).
  let temples = await Temple.find();

  // STEP 2: If DB is Empty, Fetch from OSM (The Live Fallback)
  if (!temples || temples.length === 0) {
    console.log("⚠️ Database empty. Switching to Live OSM Data...");

    const osmTemples = await fetchTemplesFromOSM(userLat, userLng);

    if (osmTemples.length > 0) {
      // SAVE the live data to DB so it's faster next time
      await Temple.insertMany(osmTemples);
      temples = osmTemples;
    } else {
      // If OSM also fails, return empty list
      temples = [];
    }
  }

  res.json({
    count: temples.length,
    source:
      temples.length > 0 && temples[0].source
        ? temples[0].source
        : "Database (Verified)",
    temples: temples,
  });
});

export { seedTemples, getNearbyTemples };
