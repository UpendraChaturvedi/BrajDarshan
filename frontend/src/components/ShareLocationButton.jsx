import React, { useState, useEffect, useContext, useRef } from "react";
import axios from "axios";
import { Navigation, Loader, StopCircle } from "lucide-react";
import AuthContext from "../context/AuthContext";

const ShareLocationButton = ({ bookingId }) => {
  const { user } = useContext(AuthContext);
  const [sharing, setSharing] = useState(false);
  const watchIdRef = useRef(null); // Use ref to persist ID across renders
  const autoStopTimerRef = useRef(null); // Ref for the 1-hour timer
  const API_URL = import.meta.env.VITE_API_URL;

  // Cleanup on unmount (if user leaves page)
  useEffect(() => {
    return () => stopSharing();
  }, []);

  const startSharing = () => {
    if (!navigator.geolocation) return alert("GPS not supported");

    setSharing(true);

    // 1. Start watching position
    const id = navigator.geolocation.watchPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const config = { headers: { Authorization: `Bearer ${user.token}` } };
          await axios.put(
            `${API_URL}/api/bookings/${bookingId}/location`,
            { latitude, longitude },
            config
          );
          console.log("📍 Location sent:", latitude, longitude);
        } catch (err) {
          console.error("Failed to send location to server", err);
        }
      },
      (err) => {
        console.warn("GPS Warning:", err.message);
        // Don't stop sharing on minor errors, just log warning
        if (err.code === 1) {
          // Permission Denied
          alert("Please allow location access.");
          stopSharing();
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 30000, // 👈 Increased to 30s to prevent 'Timeout' errors
        maximumAge: 5000, // 👈 Accept cached location if it's less than 5s old
      }
    );

    watchIdRef.current = id;

    // 2. Set Timer to Auto-Stop after 1 Hour (3600000 ms)
    autoStopTimerRef.current = setTimeout(() => {
      stopSharing();
      alert("Location sharing stopped automatically after 1 hour.");
    }, 60 * 60 * 1000);
  };

  const stopSharing = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    if (autoStopTimerRef.current) {
      clearTimeout(autoStopTimerRef.current);
      autoStopTimerRef.current = null;
    }
    setSharing(false);
  };

  return (
    <div className="mt-2">
      {!sharing ? (
        <button
          onClick={startSharing}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-xl font-bold shadow-md hover:bg-green-700 transition flex items-center justify-center gap-2"
        >
          <Navigation size={18} /> Start Live Tracking
        </button>
      ) : (
        <div className="space-y-2">
          <div className="bg-green-100 text-green-800 p-3 rounded-lg text-xs font-bold flex flex-col items-center gap-1 animate-pulse">
            <div className="flex items-center gap-2">
              <Loader size={14} className="animate-spin" /> Live Sharing ON
            </div>
            <span className="text-[10px] text-green-700 font-normal">
              Stops automatically in 1h
            </span>
          </div>
          <button
            onClick={stopSharing}
            className="w-full bg-red-500 text-white py-3 px-4 rounded-xl font-bold shadow-md hover:bg-red-600 transition flex items-center justify-center gap-2"
          >
            <StopCircle size={18} /> Stop Sharing
          </button>
        </div>
      )}
    </div>
  );
};

export default ShareLocationButton;
