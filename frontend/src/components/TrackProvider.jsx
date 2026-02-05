import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Loader, MapPin, Navigation } from "lucide-react";
import AuthContext from "../context/AuthContext";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css"; // 👈 CSS for Routing
import L from "leaflet";
import "leaflet-routing-machine"; // 👈 Import the Routing Machine

// Fix for default Leaflet marker icons
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons to distinguish You vs Driver
const driverIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1048/1048314.png", // Car/Driver Icon
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const userIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/9131/9131546.png", // User/Person Icon
  iconSize: [35, 35],
  iconAnchor: [17, 35],
});

// 👇 NEW: Routing Component to draw the road
const RoutingControl = ({ start, end }) => {
  const map = useMap();

  useEffect(() => {
    if (!start || !end || !map) return;

    // Create the routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(start.lat, start.lng), // Visitor
        L.latLng(end.lat, end.lng), // Driver
      ],
      routeWhileDragging: false,
      show: false, // Hide the text instructions box (cleaner UI)
      addWaypoints: false, // Disable dragging points
      fitSelectedRoutes: true, // Auto-zoom to show full path
      lineOptions: {
        styles: [{ color: "#2563eb", opacity: 0.7, weight: 5 }], // Blue road line
      },
      createMarker: () => null, // We already have custom markers, so hide default ones
    }).addTo(map);

    // Cleanup: Remove route when component updates/unmounts
    return () => {
      try {
        map.removeControl(routingControl);
      } catch (e) {
        console.warn("Routing cleanup warning", e);
      }
    };
  }, [start, end, map]);

  return null;
};

const TrackProvider = ({ bookingId }) => {
  const { user } = useContext(AuthContext);
  const [location, setLocation] = useState(null); // Driver Loc
  const [myLocation, setMyLocation] = useState(null); // Visitor Loc
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;

  // 1. Get Visitor's Current Location once on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setMyLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (err) => console.error("GPS Error:", err)
      );
    }
  }, []);

  // 2. Poll Driver's Live Location
  useEffect(() => {
    const fetchLocation = async () => {
      if (!user || !user.token) return;
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const res = await axios.get(
          `${API_URL}/api/bookings/${bookingId}/location`,
          config
        );

        if (res.data.isSharing && res.data.location) {
          setIsLive(true);
          setLocation(res.data.location);
        } else {
          setIsLive(false);
        }
      } catch (err) {
        console.error("Tracking error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
    const interval = setInterval(fetchLocation, 5000);
    return () => clearInterval(interval);
  }, [bookingId, user]);

  if (loading)
    return (
      <div className="p-10 text-center flex flex-col items-center">
        <Loader className="animate-spin text-blue-600 mb-2" />
        <p className="text-gray-500 text-sm">Locating Driver...</p>
      </div>
    );

  if (!isLive || !location)
    return (
      <div className="h-64 bg-gray-100 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
        <div className="bg-white p-3 rounded-full shadow-sm mb-3">
          <MapPin className="text-gray-400" size={24} />
        </div>
        <p className="text-gray-600 font-medium">No Live Signal</p>
        <p className="text-xs text-gray-400 mt-1 max-w-[200px] text-center">
          The driver hasn't started sharing location yet.
        </p>
      </div>
    );

  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200 relative z-0">
      <div className="absolute top-2 right-2 z-[1000] bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold shadow-md border border-gray-200 text-blue-700 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
        </span>
        Live Navigation
      </div>

      <MapContainer
        center={[location.latitude, location.longitude]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 🚗 Driver Marker */}
        <Marker
          position={[location.latitude, location.longitude]}
          icon={driverIcon}
        >
          <Popup>🛺 Driver is here!</Popup>
        </Marker>

        {/* 🧍 Visitor Marker (You) */}
        {myLocation && (
          <Marker position={[myLocation.lat, myLocation.lng]} icon={userIcon}>
            <Popup>📍 You are here</Popup>
          </Marker>
        )}

        {/* 🛣️ The Road Route */}
        {myLocation && location && (
          <RoutingControl
            start={myLocation}
            end={{ lat: location.latitude, lng: location.longitude }}
          />
        )}
      </MapContainer>
    </div>
  );
};

export default TrackProvider;
