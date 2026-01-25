import React, { useEffect } from "react";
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

// --- Fix Broken Leaflet Icons ---
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// --- Custom Icons ---
const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// --- HELPER: Auto-Center Map ---
// This component listens for location changes and moves the camera
const RecenterAutomatically = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng]);
  }, [lat, lng, map]);
  return null;
};

const MapComponent = ({ userLocation, route, hotels, showHotels }) => {
  // Default to Mathura if no location provided
  const center = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [27.565, 77.659];

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden z-0 relative">
      <MapContainer
        center={center}
        zoom={14}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 1. Recenter Map when user moves */}
        <RecenterAutomatically lat={center[0]} lng={center[1]} />

        {/* 2. User Marker (Red) */}
        <Marker position={center} icon={redIcon}>
          <Popup>
            <b>You are here!</b>
          </Popup>
        </Marker>

        {/* 3. Route Markers (Blue) */}
        {route &&
          route.map((step, i) => (
            <Marker key={i} position={[step.temple.lat, step.temple.lng]}>
              <Popup>
                <b>
                  {i + 1}. {step.temple.name}
                </b>
                <br />
                Stop {i + 1}
              </Popup>
            </Marker>
          ))}

        {/* 4. Hotels Markers (Green) */}
        {showHotels &&
          hotels &&
          hotels.map((h) => (
            <Marker key={h.id} position={[h.lat, h.lng]}>
              <Popup>
                <b>{h.name}</b>
                <br />₹{h.price}
              </Popup>
            </Marker>
          ))}

        {/* 5. Draw the Path Line */}
        {route && (
          <Polyline
            positions={[
              center,
              ...route.map((r) => [r.temple.lat, r.temple.lng]),
            ]}
            color="blue"
            dashArray="10, 10"
          />
        )}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
