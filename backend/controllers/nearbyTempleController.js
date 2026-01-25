import asyncHandler from "express-async-handler";
import axios from "axios";

/**
 * Fetch temples LIVE from OpenStreetMap (Overpass API)
 * FREE & No DB
 */
const fetchTemplesFromOSM = async (lat, lng, radius = 5000) => {
  try {
    const query = `
      [out:json];
      node
        ["amenity"="place_of_worship"]
        ["religion"="hindu"]
        (around:${radius},${lat},${lng});
      out;
    `;

    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(
      query
    )}`;

    const response = await axios.get(url, { timeout: 15000 });

    if (!response.data?.elements) return [];

    return response.data.elements
      .filter((el) => el.tags?.name)
      .map((el) => ({
        id: `osm_${el.id}`,
        name: el.tags.name,
        lat: el.lat,
        lng: el.lon,
      }));
  } catch (err) {
    console.error("Overpass error:", err.message);
    return [];
  }
};

/**
 * Distance calculation (Haversine – fast & free)
 */
const getDistanceKm = (lat1, lon1, lat2, lon2) => {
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

/**
 * @route POST /api/temples/nearby
 * @body { userLat, userLng }
 */
const getNearbyTemples = asyncHandler(async (req, res) => {
  const { userLat, userLng } = req.body;

  if (!userLat || !userLng) {
    res.status(400);
    throw new Error("userLat and userLng are required");
  }

  const temples = await fetchTemplesFromOSM(userLat, userLng);

  if (temples.length === 0) {
    return res.json({ temples: [] });
  }

  const sorted = temples
    .map((t) => ({
      ...t,
      distanceKm: +getDistanceKm(userLat, userLng, t.lat, t.lng).toFixed(2),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 10); // nearest 10 temples

  res.json({
    count: sorted.length,
    temples: sorted,
  });
});

export { getNearbyTemples };
