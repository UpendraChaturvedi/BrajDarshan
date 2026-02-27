
import React, { useState, useEffect, useContext, useRef } from "react";
import axios from "axios";
import MapComponent from "../components/MapComponent";
import Navbar from "../components/Navbar";
import AuthContext from "../context/AuthContext";
// 👇 IMPORT THE NEW TRACKING COMPONENT
import SOSButton from "../components/SOSButton";
import TrackProvider from "../components/TrackProvider";
import {
  Navigation,
  Bus,
  Hotel,
  Loader,
  Compass,
  BadgeCheck,
  ExternalLink,
  MapPin,
  ThumbsUp,
  ThumbsDown,
  Flag,
  X,
  Star,
  Map as MapIcon,
  CheckCircle,
  Bot,
  Send,
  Sparkles,
  Info,
  Trash2,
  Navigation2,
  Calendar,
  Clock,
  Ticket,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  CreditCard, // 👈 ADDED for Payment UI
  Banknote, // 👈 ADDED for Payment UI
} from "lucide-react";

// --- HELPER: Haversine Formula for Exact Distance ---
const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
};

const deg2rad = (deg) => deg * (Math.PI / 180);

// 👇 ADDED: HELPER TO LOAD RAZORPAY SCRIPT
const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Planner = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID; // 👈 ADDED

  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("planner");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);

  // 📍 Location States
  const [location, setLocation] = useState(null);
  const [focusedLocation, setFocusedLocation] = useState(null);

  // Data States (Initialized as empty arrays to prevent crashes)
  const [providers, setProviders] = useState([]);
  const [govtBuses, setGovtBuses] = useState([]);
  const [myBookings, setMyBookings] = useState([]);

  // --- AI GUIDE STATES ---
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      type: "ai",
      text: "Radhe Radhe! 🙏 I am your Braj Sahayak. Ask me about:\n\n• Temple Timings ⏰\n• Best Food Spots 🥛\n• History of Braj 📜",
    },
  ]);
  const chatEndRef = useRef(null);

  // --- MODAL STATES ---
  const [reviewModal, setReviewModal] = useState({
    isOpen: false,
    driverId: null,
    driverName: "",
    ratingType: "satisfied",
  });
  const [reviewComment, setReviewComment] = useState("");

  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    providerId: null,
    providerName: "",
    price: 500,
    source: "",
    destination: "",
    scheduledTime: "", // 👈 ADDED: To capture desired ride time
  });

  const [paymentMethod, setPaymentMethod] = useState("online"); // 👈 ADDED: Toggle state

  // ✨ TRACKING MODAL
  const [trackingModal, setTrackingModal] = useState({
    isOpen: false,
    bookingId: null,
    driverName: "",
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newLoc = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setLocation(newLoc);
          setFocusedLocation(newLoc);
        },
        (err) => {
          console.error("GPS Error:", err);
          // Fallback to Mathura
          const fallbackLoc = { lat: 27.565, lng: 77.6593 };
          setLocation(fallbackLoc);
          setFocusedLocation(fallbackLoc);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (activeTab === "transport" && user?.token) fetchTransportData();
  }, [activeTab, user]);

  const fetchTransportData = async () => {
    const config = { headers: { Authorization: `Bearer ${user.token}` } };

    // 👇 SAFE DATA FETCHING (Prevents Crashing) - Kept your exact URL
    try {
      const driversRes = await axios.get(
        `${API_URL}/api/bookings/drivers`,
        config
      );
      setProviders(driversRes.data || []);
    } catch (e) {
      console.error("Drivers Fetch Error", e);
      setProviders([]);
    }

    try {
      const bookingsRes = await axios.get(`${API_URL}/api/bookings/my`, config);
      setMyBookings(bookingsRes.data || []);
    } catch (e) {
      console.error("Bookings Fetch Error", e);
      setMyBookings([]);
    }

    try {
      const busRes = await axios.get(`${API_URL}/api/admin/public-bus`);
      setGovtBuses(busRes.data || []);
    } catch (e) {
      console.error("Bus Fetch Error", e);
      setGovtBuses([]);
    }
  };

  const handleGenerate = async () => {
    if (!location)
      return alert("⚠️ Waiting for location... Please allow GPS access.");
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/plan/generate`, {
        userLat: location.lat,
        userLng: location.lng,
      });
      let fetchedPlan = res.data;
      if (fetchedPlan && fetchedPlan.route) {
        const sortedRoute = fetchedPlan.route
          .map((step) => {
            const dist = getDistanceFromLatLonInKm(
              location.lat,
              location.lng,
              step.temple.lat,
              step.temple.lng
            );
            return { ...step, distance: parseFloat(dist) };
          })
          .sort((a, b) => a.distance - b.distance);
        fetchedPlan.route = sortedRoute;
      }
      setPlan(fetchedPlan);
    } catch (err) {
      alert("Planning failed. Try again.");
    }
    setLoading(false);
  };

  const handleTempleClick = (lat, lng) => {
    setFocusedLocation({ lat, lng });
    if (window.innerWidth < 1024)
      window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendMessage = async (textOverride = null) => {
    const textToSend = textOverride || chatInput;
    if (!textToSend.trim()) return;
    setChatHistory((prev) => [...prev, { type: "user", text: textToSend }]);
    setChatInput("");
    setIsTyping(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(
        `${API_URL}/api/chat`,
        { question: textToSend },
        config
      );
      setChatHistory((prev) => [...prev, { type: "ai", text: data.reply }]);
    } catch (error) {
      setChatHistory((prev) => [
        ...prev,
        { type: "ai", text: "⚠️ Network error. Please try again." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const openBookingModal = (provider) => {
    let finalPrice = provider.price || 500;
    let defaultSource = "My Current Location";
    let defaultDest = "Vrindavan";
    if (provider.availableRoutes && provider.availableRoutes.length > 0) {
      finalPrice = provider.availableRoutes[0].price;
      defaultSource = provider.availableRoutes[0].from;
      defaultDest = provider.availableRoutes[0].to;
    }
    setBookingModal({
      isOpen: true,
      providerId: provider._id,
      providerName: provider.name,
      price: finalPrice,
      source: defaultSource,
      destination: defaultDest,
      scheduledTime: "", // Reset time
    });
    setPaymentMethod("online"); // Reset payment to online
  };

  // 👇 ADDED: Time Validation Helper
  const validateBooking = () => {
    if (!bookingModal.scheduledTime) {
      alert("⚠️ Please select a Pickup Time.");
      return false;
    }
    if (new Date(bookingModal.scheduledTime).getTime() < Date.now()) {
      alert(
        "⚠️ You cannot book a ride in the past. Please select a future time."
      );
      return false;
    }
    return true;
  };

  // 👇 ADDED: Cash Booking Logic
  const handleCashBooking = async () => {
    if (!validateBooking()) return;

    setLoading(true);
    try {
      await axios.post(
        `${API_URL}/api/bookings`,
        {
          providerId: bookingModal.providerId,
          amount: bookingModal.price,
          source: bookingModal.source,
          destination: bookingModal.destination,
          date: new Date(bookingModal.scheduledTime).toISOString(), // Use scheduled time
          isPaid: false,
          paymentMethod: "Cash",
          paymentId: null,
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setBookingModal({ ...bookingModal, isOpen: false });
      alert("✅ Cash Booking Confirmed!");
      fetchTransportData();
    } catch (err) {
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 👇 ADDED: Razorpay Booking Logic
  const handleRazorpayBooking = async () => {
    if (!validateBooking()) return;

    const res = await loadRazorpay();
    if (!res) {
      alert("Razorpay SDK failed to load. Check internet connection.");
      return;
    }
    setLoading(true);

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: bookingModal.price * 100,
      currency: "INR",
      name: "Braj Darshan",
      description: `Ride with ${bookingModal.providerName}`,
      image: "https://cdn-icons-png.flaticon.com/512/3601/3601579.png",
      handler: async function (response) {
        try {
          await axios.post(
            `${API_URL}/api/bookings`,
            {
              providerId: bookingModal.providerId,
              amount: bookingModal.price,
              source: bookingModal.source,
              destination: bookingModal.destination,
              date: new Date(bookingModal.scheduledTime).toISOString(), // Use scheduled time
              isPaid: true,
              paymentMethod: "Online",
              paymentId: response.razorpay_payment_id,
            },
            { headers: { Authorization: `Bearer ${user.token}` } }
          );
          setBookingModal({ ...bookingModal, isOpen: false });
          alert(`✅ Payment Successful! Booking Confirmed.`);
          fetchTransportData();
        } catch (error) {
          alert("Payment successful but booking creation failed.");
        }
      },
      prefill: {
        name: user.name,
        email: user.email,
        contact: user.phone || "9999999999",
      },
      theme: { color: "#f97316" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    setLoading(false);
  };

  // 👇 ADDED: 1-Hour Cancellation Logic
  const handleDeleteBooking = async (bookingObj) => {
    const isPaid = bookingObj.isPaid;

    // Check time difference
    const scheduledTime = new Date(bookingObj.date).getTime();
    const currentTime = new Date().getTime();
    const hoursDifference = (scheduledTime - currentTime) / (1000 * 60 * 60);

    // If ride is less than 1 hour away, block cancellation
    if (hoursDifference > 0 && hoursDifference < 1) {
      alert(
        "⚠️ Cancellation Failed.\nYou can only cancel (and get a refund) up to 1 hour before the scheduled ride time. The driver is already preparing."
      );
      return;
    }

    const message = isPaid
      ? "⚠️ This ride is PRE-PAID.\nCancelling will initiate a REFUND.\n\nAre you sure you want to cancel?"
      : "Are you sure you want to cancel this booking?";

    if (!window.confirm(message)) return;

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`${API_URL}/api/bookings/${bookingObj._id}`, config);
      alert(
        isPaid
          ? "✅ Booking Cancelled. Refund initiated."
          : "🗑️ Booking cancelled successfully."
      );
      fetchTransportData();
    } catch (err) {
      alert("Failed to cancel booking. Please try again.");
    }
  };

  const openReviewModal = (driverId, driverName, type = "satisfied") => {
    setReviewModal({ isOpen: true, driverId, driverName, ratingType: type });
    setReviewComment("");
  };

  const handleSubmitReview = async () => {
    if (!reviewModal.driverId) return;
    try {
      await axios.post(
        `${API_URL}/api/bookings/rate/${reviewModal.driverId}`,
        { satisfaction: reviewModal.ratingType, comment: reviewComment },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setReviewModal({ ...reviewModal, isOpen: false });
      fetchTransportData();
      alert("✅ Review Submitted!");
    } catch (err) {
      alert("Failed to submit review.");
    }
  };

  const handleReport = async (providerId) => {
    const reason = window.prompt("⚠️ Report Driver\nDescribe the issue:");
    if (!reason) return;
    try {
      await axios.post(
        `${API_URL}/api/bookings/report/${providerId}`,
        { reason },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      alert("🚨 Complaint Submitted.");
    } catch (err) {
      alert("Failed to submit report.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-28 pb-12 px-4 max-w-7xl mx-auto min-h-screen bg-stone-50 relative font-sans">
        {/* --- FLOATING TAB SWITCHER --- */}
        <div className="flex justify-center mb-10 sticky top-24 z-30">
          <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-stone-200 flex gap-1 overflow-x-auto no-scrollbar">
            {[
              { id: "planner", icon: Compass, label: "Itinerary" },
              { id: "transport", icon: Bus, label: "Transport" },
              { id: "hotels", icon: Hotel, label: "Hotels" },
              { id: "guide", icon: Bot, label: "AI Guide" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-amber-500 text-white shadow-md transform scale-105"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* --- LEFT CONTENT COLUMN --- */}
          <div className="lg:col-span-4 space-y-6">
            {/* 1. PLANNER TAB */}
            {activeTab === "planner" && (
              <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-amber-100 rounded-2xl text-amber-600">
                    <Navigation size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-stone-900">
                      Plan Your Yatra
                    </h2>
                    <p className="text-xs text-stone-500">AI Optimized Route</p>
                  </div>
                </div>

                <div className="mb-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3 items-start">
                  <Info size={18} className="text-blue-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-blue-700 leading-relaxed">
                    This route is sorted by distance from your current location
                    to save time.
                  </p>
                </div>

                <button
                  onClick={handleGenerate}
                  className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-black hover:shadow-xl transition-all flex justify-center items-center gap-2 group"
                >
                  {loading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    <>
                      Generate Route{" "}
                      <Sparkles
                        size={18}
                        className="group-hover:text-amber-400 transition-colors"
                      />
                    </>
                  )}
                </button>

                {plan?.route && (
                  <div className="mt-8 space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {plan.route.map((step, i) => (
                      <div
                        key={i}
                        onClick={() =>
                          handleTempleClick(step.temple.lat, step.temple.lng)
                        }
                        className="cursor-pointer group relative flex items-center gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-100 hover:bg-white hover:shadow-md transition-all"
                      >
                        <div className="absolute left-8 top-8 bottom-0 w-0.5 bg-stone-200 group-last:hidden"></div>
                        <div className="relative z-10 w-8 h-8 rounded-full bg-white border-2 border-stone-200 flex items-center justify-center text-xs font-bold text-stone-400 group-hover:border-amber-500 group-hover:text-amber-600 transition-colors">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-stone-800 group-hover:text-amber-700 transition-colors">
                            {step.temple.name}
                          </h4>
                          <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
                            <MapPin size={10} /> {step.distance} km away
                          </p>
                        </div>
                        <ChevronRight
                          size={16}
                          className="text-stone-300 group-hover:text-amber-500"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. TRANSPORT TAB */}
            {activeTab === "transport" && (
              <div className="space-y-6 animate-fade-in">
                {/* My Rides Header */}
                <div className="flex items-center justify-between px-2">
                  <h3 className="font-bold text-lg text-stone-800 flex items-center gap-2">
                    <Ticket className="text-amber-500" /> My Bookings
                  </h3>
                </div>

                {/* Booking Cards (SAFE RENDERING) */}
                <div className="space-y-4">
                  {myBookings && myBookings.length > 0 ? (
                    myBookings.map((b) => (
                      <div
                        key={b._id}
                        className="bg-white p-5 rounded-3xl shadow-sm border border-stone-100 relative overflow-hidden group hover:shadow-md transition-all"
                      >
                        <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>

                        <div className="flex justify-between items-start mb-4 pl-4">
                          <div>
                            <h4 className="font-bold text-stone-900 text-lg">
                              {b.provider ? b.provider.name : "Driver Assigned"}
                            </h4>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-500 text-[10px] font-mono mt-1">
                              {b.provider?.vehicleNumber || "Vehicle Pending"}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="block text-xl font-bold text-green-600">
                              ₹{b.amount}
                            </span>
                            {/* 👇 ADDED: Payment Status Badge in your UI */}
                            <div className="flex flex-col items-end gap-1 mt-1">
                              {b.isPaid ? (
                                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider border border-green-200">
                                  Paid Online
                                </span>
                              ) : (
                                <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider border border-amber-200">
                                  Pay Cash
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Route Info */}
                        <div className="pl-4 mb-4 flex items-center gap-2 text-sm text-stone-600 bg-stone-50 p-2 rounded-xl">
                          <MapPin size={14} className="text-amber-500" />
                          <span className="font-medium truncate max-w-[100px]">
                            {b.source || "Start"}
                          </span>
                          <span className="text-stone-300">➝</span>
                          <span className="font-medium truncate max-w-[100px]">
                            {b.destination || "End"}
                          </span>
                        </div>

                        {/* Timings */}
                        <div className="pl-4 flex gap-4 text-xs text-stone-500 mb-4 border-b border-stone-100 pb-3">
                          <span className="flex items-center gap-1.5">
                            <Calendar size={12} className="text-amber-500" />
                            {new Date(
                              b.date || b.createdAt
                            ).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock size={12} className="text-amber-500" />
                            {new Date(b.date || b.createdAt).toLocaleTimeString(
                              [],
                              { hour: "2-digit", minute: "2-digit" }
                            )}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="pl-4 flex justify-between items-center">
                          <button
                            onClick={() =>
                              setTrackingModal({
                                isOpen: true,
                                bookingId: b._id,
                                driverName: b.provider?.name || "Driver",
                              })
                            }
                            className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition"
                          >
                            <Navigation2 size={14} /> Track Live
                          </button>

                          <div className="flex gap-2">
                            {b.provider && (
                              <button
                                onClick={() =>
                                  openReviewModal(
                                    b.provider._id,
                                    b.provider.name
                                  )
                                }
                                className="text-stone-400 hover:text-amber-500 transition p-1.5"
                              >
                                <Star size={16} />
                              </button>
                            )}
                            {/* 👇 CHANGED: Passing entire booking object for 1-hour check */}
                            <button
                              onClick={() => handleDeleteBooking(b)}
                              className="text-stone-400 hover:text-red-500 transition p-1.5"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 bg-white rounded-3xl border border-dashed border-stone-300">
                      <p className="text-stone-400 text-sm">
                        No active bookings found.
                      </p>
                    </div>
                  )}
                </div>

                {/* Govt Bus Section (SAFE RENDERING) */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-[2rem] shadow-xl relative overflow-hidden">
                  <div className="relative z-10 flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                      <Bus className="text-blue-200" /> Govt. Bus Services
                    </h2>
                    <span className="text-[10px] bg-white/20 px-2 py-1 rounded-full backdrop-blur-md">
                      Official
                    </span>
                  </div>
                  <div className="space-y-3 relative z-10 max-h-48 overflow-y-auto pr-1 custom-scrollbar-dark">
                    {govtBuses && govtBuses.length > 0 ? (
                      govtBuses.map((bus) => (
                        <div
                          key={bus._id}
                          className="bg-white/10 hover:bg-white/20 transition p-3 rounded-xl border border-white/10 flex justify-between items-center"
                        >
                          <div>
                            <p className="font-bold text-sm">
                              {bus.routeNumber}
                            </p>
                            <p className="text-[10px] text-blue-100 opacity-80">
                              {bus.startPoint} ➝ {bus.endPoint}
                            </p>
                          </div>
                          <p className="font-bold text-lg">
                            ₹{bus.ticketPrice}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-blue-200 text-center italic">
                        No buses currently available.
                      </p>
                    )}
                  </div>
                  {/* Decorative Circle */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
                </div>

                {/* Private Drivers (SAFE RENDERING) */}
                <div>
                  <h3 className="font-bold text-lg text-stone-800 mb-4 flex items-center gap-2">
                    <CheckCircle className="text-amber-600" /> Available Drivers
                  </h3>
                  <div className="space-y-4">
                    {providers && providers.length > 0 ? (
                      providers.map((p) => (
                        <div
                          key={p._id}
                          className="bg-white p-5 rounded-3xl border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex gap-3">
                              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-500">
                                {p.name.charAt(0)}
                              </div>
                              <div>
                                <h3 className="font-bold text-stone-900 flex items-center gap-1">
                                  {p.name}{" "}
                                  <BadgeCheck
                                    size={14}
                                    className="text-blue-500"
                                  />
                                </h3>
                                <span className="text-[10px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                                  {p.serviceType}
                                </span>
                              </div>
                            </div>

                            <div className="flex gap-1">
                              <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg text-green-700 text-xs font-bold">
                                <ThumbsUp size={10} /> {p.likes}
                              </div>
                              <div className="flex items-center gap-1 bg-red-50 px-2 py-1 rounded-lg text-red-700 text-xs font-bold">
                                <ThumbsDown size={10} /> {p.dislikes}
                              </div>
                            </div>
                          </div>

                          <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100 mb-4">
                            {p.availableRoutes &&
                            p.availableRoutes.length > 0 ? (
                              p.availableRoutes.map((r, i) => (
                                <div
                                  key={i}
                                  className="flex justify-between text-sm border-b border-stone-200 last:border-0 pb-2 mb-2 last:mb-0 last:pb-0"
                                >
                                  <span className="flex items-center gap-2 text-stone-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                                    {r.from}{" "}
                                    <span className="text-stone-300">➝</span>{" "}
                                    {r.to}
                                  </span>
                                  <span className="font-bold text-stone-900">
                                    ₹{r.price}
                                  </span>
                                </div>
                              ))
                            ) : (
                              <p className="text-xs text-stone-400 italic text-center">
                                No standard routes listed.
                              </p>
                            )}
                          </div>

                          <div className="flex gap-3">
                            <button
                              onClick={() => handleReport(p._id)}
                              className="p-2.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition"
                            >
                              <Flag size={18} />
                            </button>
                            <button
                              onClick={() => openBookingModal(p)}
                              className="flex-1 bg-stone-900 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-black transition shadow-lg"
                            >
                              Book Ride
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10 bg-white rounded-3xl border border-dashed border-stone-300">
                        <AlertTriangle className="mx-auto text-stone-300 mb-2" />
                        <p className="text-stone-500">
                          No verified drivers online.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 3. HOTELS TAB */}
            {activeTab === "hotels" && (
              <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-stone-100 animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-bold flex items-center gap-2 text-stone-900">
                    <Hotel className="text-purple-500" /> Recommended Stays
                  </h2>
                  <a
                    href={`http://googleusercontent.com/maps.google.com/?q=Hotels+in+Vrindavan`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full hover:bg-purple-100 transition"
                  >
                    View Map
                  </a>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      name: "Hotel Yamnotri Dham",
                      price: 880,
                      rating: 4.2,
                      address: "Near Prem Mandir",
                    },
                    {
                      name: "Luxury Palace Vrindavan",
                      price: 1259,
                      rating: 4.8,
                      address: "Raman Reti Road",
                    },
                    {
                      name: "Krishna International",
                      price: 1500,
                      rating: 4.0,
                      address: "Chhatikara Road",
                    },
                  ].map((h, i) => (
                    <div
                      key={i}
                      className="group p-4 bg-stone-50 rounded-2xl border border-stone-100 hover:bg-white hover:shadow-lg hover:border-purple-100 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-stone-800">{h.name}</h3>
                        <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded text-[10px] font-bold">
                          <Star size={10} fill="currentColor" /> {h.rating}
                        </div>
                      </div>
                      <p className="text-xs text-stone-500 flex items-center gap-1 mb-4">
                        <MapIcon size={12} /> {h.address}
                      </p>
                      <div className="flex justify-between items-center pt-3 border-t border-stone-200">
                        <span className="font-bold text-stone-900">
                          ₹{h.price}
                          <span className="text-[10px] font-normal text-stone-400">
                            /night
                          </span>
                        </span>
                        <a
                          href={`https://www.google.com/travel/search?q=${h.name}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-bold text-purple-600 hover:underline"
                        >
                          Check Availability
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. AI GUIDE TAB */}
            {activeTab === "guide" && (
              <div className="bg-white rounded-[2rem] shadow-xl border border-stone-100 overflow-hidden flex flex-col h-[600px] animate-fade-in">
                {/* Chat Header */}
                <div className="bg-stone-900 p-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md">
                      <Bot size={20} className="text-amber-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">Braj Sahayak</h3>
                      <div className="flex items-center gap-1.5 opacity-60">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-[10px]">Always Online</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setChatHistory([])}
                    className="text-white/50 hover:text-white transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
                  {chatHistory.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex w-full ${
                        msg.type === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                          msg.type === "user"
                            ? "bg-amber-500 text-white rounded-tr-sm"
                            : "bg-white text-stone-700 border border-stone-100 rounded-tl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-2 items-center text-xs text-stone-400 ml-2">
                      <div className="w-2 h-2 bg-stone-300 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-stone-300 rounded-full animate-bounce delay-75"></div>
                      <div className="w-2 h-2 bg-stone-300 rounded-full animate-bounce delay-150"></div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-stone-100">
                  <div className="flex gap-2 mb-3 overflow-x-auto pb-2 no-scrollbar">
                    {[
                      "Banke Bihari Timings",
                      "Best Lassi?",
                      "Yamuna Aarti Time",
                    ].map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSendMessage(s)}
                        className="whitespace-nowrap px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold rounded-full hover:bg-stone-200 transition"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full bg-stone-100 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                      placeholder="Ask anything..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      className="absolute right-2 top-2 bg-stone-900 text-white p-1.5 rounded-lg hover:bg-black transition"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* --- RIGHT MAP COLUMN (STICKY) --- */}
          <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-28 hidden lg:block">
            <div className="h-full bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-stone-300/50 border border-white overflow-hidden relative">
              <div className="absolute inset-0 rounded-[2rem] overflow-hidden">
                <MapComponent
                  userLocation={location}
                  viewCenter={focusedLocation}
                  route={plan?.route}
                />
              </div>

              {/* Map Floating Controls (Optional Visual) */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-lg border border-white/50 text-xs font-bold text-stone-600 flex flex-col gap-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div> You
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div> Temple
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- BOOKING MODAL (PREMIUM) --- */}
        {bookingModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-md p-4 animate-fade-in">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden animate-scale-up">
              <div className="bg-stone-50 p-6 border-b border-stone-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-stone-900 flex items-center gap-2">
                  <Ticket className="text-amber-500" size={20} /> Booking
                  Details
                </h3>
                <button
                  onClick={() =>
                    setBookingModal({ ...bookingModal, isOpen: false })
                  }
                  className="p-2 bg-white rounded-full text-stone-400 hover:text-stone-900 shadow-sm transition"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                  <p className="text-xs font-bold text-amber-600 uppercase tracking-wide">
                    Total Fare
                  </p>
                  <p className="text-4xl font-serif font-bold text-stone-900 mt-1">
                    ₹{bookingModal.price}
                  </p>
                  <p className="text-[10px] text-stone-500 mt-1">
                    Inclusive of all taxes
                  </p>
                </div>

                {/* 👇 ADDED: PAYMENT METHOD UI (Maintains your exact style) */}
                <div>
                  <label className="text-xs font-bold text-stone-400 uppercase ml-1 mb-2 block">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPaymentMethod("online")}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === "online"
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-stone-100 bg-stone-50 text-stone-500 hover:border-stone-200"
                      }`}
                    >
                      <CreditCard size={24} className="mb-2" />
                      <span className="text-xs font-bold">Pay Now</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod("cash")}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === "cash"
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-stone-100 bg-stone-50 text-stone-500 hover:border-stone-200"
                      }`}
                    >
                      <Banknote size={24} className="mb-2" />
                      <span className="text-xs font-bold">Cash</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                      Pickup
                    </label>
                    <input
                      className="w-full mt-1 bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      value={bookingModal.source}
                      onChange={(e) =>
                        setBookingModal({
                          ...bookingModal,
                          source: e.target.value,
                        })
                      }
                    />
                    <MapPin
                      className="absolute right-3 top-8 text-stone-400"
                      size={16}
                    />
                  </div>
                  <div className="relative">
                    <label className="text-xs font-bold text-stone-400 uppercase ml-1">
                      Drop
                    </label>
                    <input
                      className="w-full mt-1 bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      value={bookingModal.destination}
                      onChange={(e) =>
                        setBookingModal({
                          ...bookingModal,
                          destination: e.target.value,
                        })
                      }
                    />
                    <MapPin
                      className="absolute right-3 top-8 text-stone-400"
                      size={16}
                    />
                  </div>

                  {/* 👇 ADDED: SCHEDULE TIME UI */}
                  <div className="relative">
                    <label className="text-xs font-bold text-stone-400 uppercase ml-1 flex items-center gap-1">
                      <Clock size={12} /> Scheduled Pickup Time
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full mt-1 bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      value={bookingModal.scheduledTime}
                      onChange={(e) =>
                        setBookingModal({
                          ...bookingModal,
                          scheduledTime: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* 👇 ADDED: DYNAMIC CONFIRM BUTTON */}
                {paymentMethod === "online" ? (
                  <button
                    onClick={handleRazorpayBooking}
                    className="w-full py-4 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <CreditCard size={18} /> Pay & Book
                  </button>
                ) : (
                  <button
                    onClick={handleCashBooking}
                    className="w-full py-4 rounded-xl font-bold text-white bg-stone-900 hover:bg-black shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} /> Confirm Cash Booking
                  </button>
                )}

                <p className="text-[10px] text-center text-stone-400">
                  {paymentMethod === "online"
                    ? "Secured by Razorpay • 100% Refundable up to 1 hr prior"
                    : "Pay cash directly to driver after ride"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* --- TRACKING MODAL --- */}
        {trackingModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-md p-4">
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden relative">
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={() =>
                    setTrackingModal({ isOpen: false, bookingId: null })
                  }
                  className="bg-white text-stone-900 p-2 rounded-full shadow-lg hover:scale-110 transition"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="h-[500px]">
                <TrackProvider bookingId={trackingModal.bookingId} />
              </div>
              <div className="p-4 bg-white border-t border-stone-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-stone-900">Live Tracking</p>
                  <p className="text-xs text-stone-500">
                    Driver: {trackingModal.driverName}
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold animate-pulse">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div> Live
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- REVIEW MODAL --- */}
        {reviewModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-md p-4">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm p-6 text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} fill="currentColor" />
              </div>
              <h3 className="font-bold text-xl text-stone-900 mb-1">
                Rate Experience
              </h3>
              <p className="text-sm text-stone-500 mb-6">
                How was your ride with {reviewModal.driverName}?
              </p>

              <textarea
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 mb-4"
                placeholder="Share your feedback..."
                rows="3"
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
              ></textarea>

              <div className="flex gap-3">
                <button
                  onClick={() => setReviewModal({ isOpen: false })}
                  className="flex-1 py-3 font-bold text-stone-500 hover:bg-stone-50 rounded-xl transition"
                >
                  Skip
                </button>
                <button
                  onClick={handleSubmitReview}
                  className="flex-1 py-3 font-bold text-white bg-stone-900 hover:bg-black rounded-xl shadow-lg transition"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        <SOSButton />
      </div>
    </>
  );
};

export default Planner;