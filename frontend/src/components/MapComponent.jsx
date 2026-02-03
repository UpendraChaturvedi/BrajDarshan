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
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// --- 🔴 CUSTOM ICON: User Location (Red) ---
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

// --- 🔵 CUSTOM ICON: Temples (Blue) ---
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

// --- 🏨 CUSTOM ICON: Hotels (Green) ---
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

// --- HELPER: Smoothly Recenter Map ---
const RecenterAutomatically = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], 14, { duration: 1.5 });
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

  // 1. Determine Map Center (Priority: ViewCenter -> UserLocation -> Default Mathura)
  const centerLat = viewCenter?.lat || userLocation?.lat || 27.565;
  const centerLng = viewCenter?.lng || userLocation?.lng || 77.659;

  // 2. Fetch OSRM Road Path
  useEffect(() => {
    if (!userLocation || !route || route.length === 0) {
      setRoadPath([]);
      return;
    }
    const fetchRoadRoute = async () => {
      let coordsString = `${userLocation.lng},${userLocation.lat}`;
      route.forEach((step) => {
        coordsString += `;${step.temple.lng},${step.temple.lat}`;
      });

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
        console.error("OSRM Route Error:", error);
        // Fallback: Straight lines
        const straightPath = [
          [userLocation.lat, userLocation.lng],
          ...route.map((r) => [r.temple.lat, r.temple.lng]),
        ];
        setRoadPath(straightPath);
      }
    };
    fetchRoadRoute();
  }, [route, userLocation]);

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden z-0 relative shadow-inner bg-gray-100">
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={13}
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 1. Recenter Logic */}
        <RecenterAutomatically lat={centerLat} lng={centerLng} />

        {/* 2. 🔴 USER PIN (Only renders if we have GPS) */}
        {userLocation && (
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
          route.map((step, i) => (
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
          ))}

        {/* 4. 🏨 HOTEL MARKERS */}
        {showHotels &&
          hotels &&
          hotels.map((h) => (
            <Marker key={h.id} position={[h.lat, h.lng]} icon={hotelIcon}>
              <Popup>
                <b>{h.name}</b>
                <br />
                <span className="text-green-600 font-bold">₹{h.price}</span>
              </Popup>
            </Marker>
          ))}

        {/* 5. 🛣️ ROAD PATH */}
        {roadPath.length > 0 && (
          <Polyline
            positions={roadPath}
            pathOptions={{
              color: "#4f46e5",
              weight: 6,
              opacity: 0.8,
              lineCap: "round",
              lineJoin: "round",
            }}
          />
        )}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
