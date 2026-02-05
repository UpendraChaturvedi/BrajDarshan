import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import axios from "axios";

// --- Fix Leaflet Icons ---
// This handles the issue where markers don't show up in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// --- Custom Icons ---
const userIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const templeIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const hotelIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// --- 🛡️ STRICT VALIDATION HELPER ---
const isValidCoordinate = (val) => {
  if (val === null || val === undefined) return false;
  const num = parseFloat(val);
  return !isNaN(num) && isFinite(num);
};

// --- HELPER: Smoothly Recenter Map ---
const RecenterAutomatically = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    // Only move map if BOTH coordinates are strictly valid
    if (isValidCoordinate(lat) && isValidCoordinate(lng)) {
      try {
        map.flyTo([lat, lng], 13, { duration: 1.5 });
      } catch (e) {
        console.warn("Map flight prevented:", e);
      }
    }
  }, [lat, lng, map]);
  return null;
};

// --- MAIN COMPONENT ---
const MapComponent = ({
  userLocation,
  viewCenter,
  route,
  hotels,
  showHotels,
}) => {
  const [roadPath, setRoadPath] = useState([]);

  // 1. Determine Map Center with Strict Fallbacks
  const defaultLat = 27.4924; // Mathura
  const defaultLng = 77.6737;

  let centerLat = defaultLat;
  let centerLng = defaultLng;

  // Priority logic for centering
  if (
    viewCenter &&
    isValidCoordinate(viewCenter.lat) &&
    isValidCoordinate(viewCenter.lng)
  ) {
    centerLat = viewCenter.lat;
    centerLng = viewCenter.lng;
  } else if (
    userLocation &&
    isValidCoordinate(userLocation.lat) &&
    isValidCoordinate(userLocation.lng)
  ) {
    centerLat = userLocation.lat;
    centerLng = userLocation.lng;
  }

  // 2. Fetch OSRM Road Path
  useEffect(() => {
    if (
      !userLocation ||
      !isValidCoordinate(userLocation.lat) ||
      !route ||
      route.length === 0
    ) {
      setRoadPath([]);
      return;
    }

    const fetchRoadRoute = async () => {
      let coordsString = `${userLocation.lng},${userLocation.lat}`;
      let hasValidWaypoints = false;

      route.forEach((step) => {
        if (
          step.temple &&
          isValidCoordinate(step.temple.lng) &&
          isValidCoordinate(step.temple.lat)
        ) {
          coordsString += `;${step.temple.lng},${step.temple.lat}`;
          hasValidWaypoints = true;
        }
      });

      if (!hasValidWaypoints) return;

      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=full&geometries=geojson`;
        const res = await axios.get(url);

        if (res.data.routes && res.data.routes.length > 0) {
          const coords = res.data.routes[0].geometry.coordinates.map((c) => [
            c[1],
            c[0],
          ]);
          setRoadPath(coords);
        }
      } catch (error) {
        // Fallback: Straight lines
        const straightPath = [[userLocation.lat, userLocation.lng]];
        route.forEach((r) => {
          if (r.temple && isValidCoordinate(r.temple.lat)) {
            straightPath.push([r.temple.lat, r.temple.lng]);
          }
        });
        setRoadPath(straightPath);
      }
    };

    fetchRoadRoute();
  }, [route, userLocation]);

  return (
    <div className="h-full w-full rounded-[2rem] overflow-hidden z-0 relative shadow-inner bg-stone-100 border border-stone-200">
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={13}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 1. Recenter Logic */}
        <RecenterAutomatically lat={centerLat} lng={centerLng} />

        {/* 2. 🔴 USER PIN */}
        {userLocation && isValidCoordinate(userLocation.lat) && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={userIcon}
          >
            <Popup className="font-sans">
              <div className="text-center">
                <b className="text-red-600 text-sm">You are here</b>
                <br />
                <span className="text-xs text-gray-500">Live GPS</span>
              </div>
            </Popup>
          </Marker>
        )}

        {/* 3. 🔵 TEMPLE MARKERS */}
        {route &&
          route.map((step, i) => {
            if (!step.temple || !isValidCoordinate(step.temple.lat))
              return null;
            return (
              <Marker
                key={i}
                position={[step.temple.lat, step.temple.lng]}
                icon={templeIcon}
              >
                <Popup>
                  <div className="text-center">
                    <b className="text-blue-700">{step.temple.name}</b>
                    <br />
                    <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full mt-1 inline-block">
                      Stop {i + 1}
                    </span>
                  </div>
                </Popup>
              </Marker>
            );
          })}

        {/* 4. 🏨 HOTEL MARKERS */}
        {showHotels &&
          hotels &&
          hotels.map((h) => {
            if (!isValidCoordinate(h.lat)) return null;
            return (
              <Marker key={h.id} position={[h.lat, h.lng]} icon={hotelIcon}>
                <Popup>
                  <b>{h.name}</b>
                  <br />
                  <span className="text-green-600 font-bold">₹{h.price}</span>
                </Popup>
              </Marker>
            );
          })}

        {/* 5. 🛣️ ROAD PATH */}
        {roadPath.length > 0 && (
          <Polyline
            positions={roadPath}
            pathOptions={{
              color: "#4f46e5",
              weight: 5,
              opacity: 0.7,
              lineCap: "round",
              lineJoin: "round",
              dashArray: "10, 10",
            }}
          />
        )}
      </MapContainer>
    </div>
  );
};

// 👇 CRITICAL: THIS LINE WAS LIKELY MISSING
export default MapComponent;
