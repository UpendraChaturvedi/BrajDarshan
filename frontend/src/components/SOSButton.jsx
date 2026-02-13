import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AlertTriangle, Loader } from "lucide-react";
import AuthContext from "../context/AuthContext";

const SOSButton = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const { user } = useContext(AuthContext);

  const [clicks, setClicks] = useState(0);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle"); // idle, sending, sent, error

  useEffect(() => {
    // Reset clicks if user stops clicking for 1 second
    const timer = setTimeout(() => setClicks(0), 1000);
    return () => clearTimeout(timer);
  }, [clicks]);

  const handleClick = () => {
    if (loading) return;

    const newCount = clicks + 1;
    setClicks(newCount);

    if (newCount === 3) {
      triggerSOS();
      setClicks(0); // Reset immediately after trigger
    }
  };

  const triggerSOS = () => {
    if (!navigator.geolocation) {
      alert("GPS not supported. Cannot send location.");
      return;
    }

    setLoading(true);
    setStatus("sending");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          await axios.post(`${API_URL}/api/sos`, {
            latitude,
            longitude,
            userName: user?.name || "Visitor",
            contact: user?.phone || "N/A",
          });
          setStatus("sent");
          alert("🚨 SOS SENT! Help is on the way.");
        } catch (err) {
          setStatus("error");
          alert("Failed to send SOS. Call Police manually!");
        } finally {
          setLoading(false);
          // Reset status after 5 seconds
          setTimeout(() => setStatus("idle"), 5000);
        }
      },
      (err) => {
        setLoading(false);
        alert("Unable to get location for SOS.");
      }
    );
  };

  // Dynamic Styles based on status
  let buttonColor = "bg-red-600 hover:bg-red-700 shadow-red-500/50";
  if (status === "sending") buttonColor = "bg-yellow-500 animate-pulse";
  if (status === "sent") buttonColor = "bg-green-600";

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-50 p-4 rounded-full text-white shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex flex-col items-center justify-center w-16 h-16 border-4 border-white ${buttonColor}`}
      title="Tap 3 times for SOS"
    >
      {loading ? (
        <Loader size={24} className="animate-spin" />
      ) : (
        <AlertTriangle size={24} fill="currentColor" className="text-white" />
      )}
      <span className="text-[8px] font-bold mt-0.5 uppercase tracking-wider">
        {status === "idle" ? "SOS" : status}
      </span>

      {/* Ripple Effect Animation when idle */}
      {status === "idle" && (
        <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping -z-10"></span>
      )}
    </button>
  );
};

export default SOSButton;
