// import React, { useState, useEffect, useContext, useRef } from "react";
// import axios from "axios";
// import MapComponent from "../components/MapComponent";
// import Navbar from "../components/Navbar";
// import AuthContext from "../context/AuthContext";
// import {
//   Navigation,
//   Bus,
//   Hotel,
//   Loader,
//   Compass,
//   BadgeCheck,
//   ExternalLink,
//   MapPin,
//   ThumbsUp,
//   ThumbsDown,
//   Flag,
//   X,
//   Star,
//   Map as MapIcon,
//   CheckCircle,
//   Bot,
//   Send,
//   Sparkles,
//   Info,
//   Trash2,
// } from "lucide-react";

// // --- HELPER: Haversine Formula for Exact Distance ---
// const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
//   const R = 6371; // Radius of the earth in km
//   const dLat = deg2rad(lat2 - lat1);
//   const dLon = deg2rad(lon2 - lon1);
//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(deg2rad(lat1)) *
//       Math.cos(deg2rad(lat2)) *
//       Math.sin(dLon / 2) *
//       Math.sin(dLon / 2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   const d = R * c; // Distance in km
//   return d.toFixed(1); // Return 1 decimal place
// };

// const deg2rad = (deg) => {
//   return deg * (Math.PI / 180);
// };

// const Planner = () => {
//   const API_URL = import.meta.env.VITE_API_URL;

//   const { user } = useContext(AuthContext);
//   const [activeTab, setActiveTab] = useState("planner");
//   const [loading, setLoading] = useState(false);
//   const [plan, setPlan] = useState(null);

//   // 📍 Location States
//   // Initialize as NULL to prevent fake pins before GPS loads
//   const [location, setLocation] = useState(null);
//   const [focusedLocation, setFocusedLocation] = useState(null);

//   // Data States
//   const [providers, setProviders] = useState([]);
//   const [govtBuses, setGovtBuses] = useState([]);
//   const [myBookings, setMyBookings] = useState([]);

//   // --- AI GUIDE STATES ---
//   const [chatInput, setChatInput] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [chatHistory, setChatHistory] = useState([
//     {
//       type: "ai",
//       text: "Radhe Radhe! 🙏 I am your Braj Sahayak. Ask me about:\n\n• Temple Timings ⏰\n• Best Food Spots 🥛\n• History of Braj 📜",
//     },
//   ]);
//   const chatEndRef = useRef(null);

//   // --- MODAL STATES ---
//   const [reviewModal, setReviewModal] = useState({
//     isOpen: false,
//     driverId: null,
//     driverName: "",
//     ratingType: "satisfied",
//   });
//   const [reviewComment, setReviewComment] = useState("");

//   const [bookingModal, setBookingModal] = useState({
//     isOpen: false,
//     providerId: null,
//     providerName: "",
//     price: 500,
//   });

//   // Scroll to bottom of chat
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatHistory, isTyping]);

//   // 1. Get Real GPS Location
//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (pos) => {
//           const newLoc = {
//             lat: pos.coords.latitude,
//             lng: pos.coords.longitude,
//           };
//           setLocation(newLoc);
//           setFocusedLocation(newLoc); // Center map on user initially
//         },
//         (err) => {
//           console.error("GPS Error:", err);
//           // Fallback to Mathura if GPS denied
//           const fallbackLoc = { lat: 27.565, lng: 77.6593 };
//           setLocation(fallbackLoc);
//           setFocusedLocation(fallbackLoc);
//         }
//       );
//     }
//   }, []);

//   useEffect(() => {
//     if (activeTab === "transport") fetchTransportData();
//   }, [activeTab, user.token]);

//   const fetchTransportData = () => {
//     const config = { headers: { Authorization: `Bearer ${user.token}` } };

//     axios
//       .get(`${API_URL}/api/bookings/drivers`, config)
//       .then((res) => setProviders(res.data));

//     axios
//       .get(`${API_URL}/api/bookings/my`, config)
//       .then((res) => setMyBookings(res.data));

//     axios
//       .get(`${API_URL}/api/admin/public-bus`)
//       .then((res) => setGovtBuses(res.data));
//   };

//   // --- GENERATE & SORT ROUTE ---
//   const handleGenerate = async () => {
//     if (!location) {
//       alert("⚠️ Waiting for location... Please allow GPS access.");
//       return;
//     }

//     setLoading(true);
//     try {
//       // 1. Fetch raw list from backend
//       const res = await axios.post(`${API_URL}/api/plan/generate`, {
//         userLat: location.lat,
//         userLng: location.lng,
//       });

//       let fetchedPlan = res.data;

//       // 2. RE-CALCULATE & SORT on Frontend for precision
//       if (fetchedPlan && fetchedPlan.route) {
//         const sortedRoute = fetchedPlan.route
//           .map((step) => {
//             // Calculate exact distance from current user location
//             const dist = getDistanceFromLatLonInKm(
//               location.lat,
//               location.lng,
//               step.temple.lat,
//               step.temple.lng
//             );
//             return { ...step, distance: parseFloat(dist) };
//           })
//           .sort((a, b) => a.distance - b.distance); // Sort Nearest First

//         fetchedPlan.route = sortedRoute;
//       }

//       setPlan(fetchedPlan);
//     } catch (err) {
//       alert("Planning failed. Try again.");
//     }
//     setLoading(false);
//   };

//   // --- CLICK TO FOCUS MAP ---
//   const handleTempleClick = (lat, lng) => {
//     setFocusedLocation({ lat, lng });
//     // Optional: Smooth scroll to map on mobile
//     if (window.innerWidth < 1024) {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   // --- AI LOGIC ---
//   const handleSendMessage = async (textOverride = null) => {
//     const textToSend = textOverride || chatInput;
//     if (!textToSend.trim()) return;

//     setChatHistory((prev) => [...prev, { type: "user", text: textToSend }]);
//     setChatInput("");
//     setIsTyping(true);

//     try {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };
//       const { data } = await axios.post(
//         `${API_URL}/api/chat`,
//         { question: textToSend },
//         config
//       );
//       setChatHistory((prev) => [...prev, { type: "ai", text: data.reply }]);
//     } catch (error) {
//       setChatHistory((prev) => [
//         ...prev,
//         {
//           type: "ai",
//           text: "⚠️ I am having trouble connecting to the network. Please try again.",
//         },
//       ]);
//     } finally {
//       setIsTyping(false);
//     }
//   };

//   // --- BOOKING LOGIC ---
//   const openBookingModal = (provider) => {
//     let finalPrice = provider.price || 500;
//     if (provider.availableRoutes && provider.availableRoutes.length > 0) {
//       finalPrice = provider.availableRoutes[0].price;
//     }
//     setBookingModal({
//       isOpen: true,
//       providerId: provider._id,
//       providerName: provider.name,
//       price: finalPrice,
//     });
//   };

//   const handleConfirmBooking = async () => {
//     setBookingModal({ ...bookingModal, isOpen: false });
//     setLoading(true);

//     try {
//       await axios.post(
//         `${API_URL}/api/bookings`,
//         {
//           providerId: bookingModal.providerId,
//           amount: bookingModal.price,
//           isPaid: false,
//           paymentId: null,
//           source: "Current Location",
//           destination: "Vrindavan Tour",
//           date: new Date().toISOString(),
//         },
//         { headers: { Authorization: `Bearer ${user.token}` } }
//       );

//       alert("✅ Booking Confirmed Successfully!");
//       fetchTransportData();
//     } catch (err) {
//       alert("Booking failed. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- REVIEW & REPORT ---
//   const openReviewModal = (driverId, driverName, type = "satisfied") => {
//     setReviewModal({ isOpen: true, driverId, driverName, ratingType: type });
//     setReviewComment("");
//   };

//   const handleSubmitReview = async () => {
//     if (!reviewModal.driverId) return;
//     try {
//       await axios.post(
//         `${API_URL}/api/bookings/rate/${reviewModal.driverId}`,
//         { satisfaction: reviewModal.ratingType, comment: reviewComment },
//         { headers: { Authorization: `Bearer ${user.token}` } }
//       );
//       setReviewModal({ ...reviewModal, isOpen: false });
//       fetchTransportData();
//       alert("✅ Review Submitted!");
//     } catch (err) {
//       alert("Failed to submit review.");
//     }
//   };

//   const handleReport = async (providerId) => {
//     const reason = window.prompt("⚠️ Report Driver\nDescribe the issue:");
//     if (!reason) return;
//     try {
//       await axios.post(
//         `${API_URL}/api/bookings/report/${providerId}`,
//         { reason },
//         { headers: { Authorization: `Bearer ${user.token}` } }
//       );
//       alert("🚨 Complaint Submitted.");
//     } catch (err) {
//       alert("Failed to submit report.");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen bg-gray-50 relative">
//         {/* --- TAB SWITCHER --- */}
//         <div className="flex justify-center mb-8">
//           <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 flex gap-1">
//             {[
//               { id: "planner", icon: Navigation, label: "Itinerary" },
//               { id: "transport", icon: Bus, label: "Transport" },
//               { id: "hotels", icon: Hotel, label: "Hotels" },
//               { id: "guide", icon: Bot, label: "AI Guide" },
//             ].map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
//                   activeTab === tab.id
//                     ? "bg-gray-900 text-white shadow-lg"
//                     : "text-gray-500 hover:bg-gray-100"
//                 }`}
//               >
//                 <tab.icon size={18} /> {tab.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="grid lg:grid-cols-12 gap-8">
//           {/* LEFT CONTENT COLUMN */}
//           <div className="lg:col-span-4 space-y-6">
//             {/* 1. PLANNER TAB */}
//             {activeTab === "planner" && (
//               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
//                 <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
//                   <Compass className="text-orange-600" /> Plan Your Yatra
//                 </h2>

//                 <div className="mb-4 text-xs text-gray-500 bg-blue-50 p-2 rounded-lg border border-blue-100 flex gap-2 items-center">
//                   <Info size={14} className="text-blue-500" />
//                   <span>Sorted by nearest to your location.</span>
//                 </div>

//                 <button
//                   onClick={handleGenerate}
//                   className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition flex justify-center items-center gap-2"
//                 >
//                   {loading ? (
//                     <Loader className="animate-spin" />
//                   ) : (
//                     "Show Optimized Route ✨"
//                   )}
//                 </button>
//                 {plan?.route && (
//                   <div className="mt-6 border-t border-gray-100 pt-6">
//                     <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">
//                       {plan.route.map((step, i) => (
//                         <div
//                           key={i}
//                           onClick={() =>
//                             handleTempleClick(step.temple.lat, step.temple.lng)
//                           }
//                           className="cursor-pointer group flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 hover:border-orange-200 transition"
//                         >
//                           <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200 group-hover:bg-orange-500 group-hover:text-white transition">
//                             {i + 1}
//                           </div>
//                           <div>
//                             <h4 className="font-bold text-gray-800 group-hover:text-orange-700 transition">
//                               {step.temple.name}
//                             </h4>
//                             <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
//                               <MapPin size={10} /> {step.distance} km from you
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* 2. TRANSPORT TAB */}
//             {activeTab === "transport" && (
//               <div className="space-y-6">
//                 {/* My Rides */}
//                 {myBookings.length > 0 && (
//                   <div className="bg-white p-6 rounded-3xl shadow-md border border-green-100 mb-6 relative overflow-hidden">
//                     <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
//                       <BadgeCheck size={18} /> Confirmed Bookings
//                     </h3>
//                     <div className="space-y-4">
//                       {myBookings
//                         .filter((b) => b.provider)
//                         .map((b) => (
//                           <div
//                             key={b._id}
//                             className="p-4 bg-green-50 rounded-2xl border border-green-100 mb-2"
//                           >
//                             <p className="font-bold text-gray-900">
//                               {b.provider.name}
//                             </p>
//                             <div className="flex justify-between items-center mt-2">
//                               <p className="text-xs text-gray-500">
//                                 {b.provider.vehicleNumber}
//                               </p>
//                               <button
//                                 onClick={() =>
//                                   openReviewModal(
//                                     b.provider._id,
//                                     b.provider.name
//                                   )
//                                 }
//                                 className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded font-bold hover:bg-green-200 transition"
//                               >
//                                 Rate
//                               </button>
//                             </div>
//                           </div>
//                         ))}
//                     </div>
//                   </div>
//                 )}

//                 <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
//                   <h2 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
//                     <Bus className="text-blue-200" /> Govt. Bus
//                   </h2>
//                   <div className="space-y-3 relative z-10">
//                     {govtBuses.map((bus) => (
//                       <div
//                         key={bus._id}
//                         className="bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-sm flex justify-between"
//                       >
//                         <div>
//                           <p className="font-bold">{bus.routeNumber}</p>
//                           <p className="text-xs text-blue-100">
//                             {bus.startPoint} ➝ {bus.endPoint}
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="font-bold">₹{bus.ticketPrice}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
//                   <h2 className="text-xl font-bold mb-4">Private Drivers</h2>
//                   <div className="space-y-6">
//                     {providers.map((p) => (
//                       <div
//                         key={p._id}
//                         className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition"
//                       >
//                         <div className="flex justify-between items-start mb-3">
//                           <div>
//                             <h3 className="font-bold text-lg flex items-center gap-2">
//                               {p.name}{" "}
//                               <BadgeCheck size={16} className="text-blue-500" />
//                             </h3>
//                             <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
//                               {p.serviceType}
//                             </span>
//                           </div>
//                           <div className="flex flex-col items-end gap-2">
//                             <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
//                               <span className="text-green-700 px-2 text-xs font-bold flex gap-1">
//                                 <ThumbsUp size={12} /> {p.likes}
//                               </span>
//                               <span className="text-red-600 px-2 text-xs font-bold flex gap-1">
//                                 <ThumbsDown size={12} /> {p.dislikes}
//                               </span>
//                             </div>
//                             <div className="flex gap-2">
//                               <button
//                                 onClick={() => handleReport(p._id)}
//                                 className="text-red-400 p-2 rounded-lg hover:bg-red-50"
//                               >
//                                 <Flag size={16} />
//                               </button>
//                               <button
//                                 onClick={() => openBookingModal(p)}
//                                 className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg hover:bg-gray-800"
//                               >
//                                 Book
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
//                           {p.availableRoutes?.length > 0 ? (
//                             p.availableRoutes.map((r, i) => (
//                               <div
//                                 key={i}
//                                 className="flex justify-between text-sm border-b border-gray-200 last:border-0 pb-1 mb-1"
//                               >
//                                 <span className="flex items-center gap-2 text-gray-700">
//                                   <MapPin
//                                     size={12}
//                                     className="text-orange-500"
//                                   />{" "}
//                                   {r.from} ➝ {r.to}
//                                 </span>
//                                 <span className="font-bold">₹{r.price}</span>
//                               </div>
//                             ))
//                           ) : (
//                             <p className="text-xs italic text-gray-400">
//                               Call for rates
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* 3. HOTELS TAB */}
//             {activeTab === "hotels" && (
//               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-xl font-bold flex items-center gap-2">
//                     <Hotel className="text-purple-500" /> Top Stays
//                   </h2>
//                   <a
//                     href={`http://googleusercontent.com/maps.google.com/?q=Hotels+in+Vrindavan`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline bg-blue-50 px-3 py-1 rounded-full"
//                   >
//                     View Map <ExternalLink size={12} />
//                   </a>
//                 </div>

//                 <div className="space-y-4">
//                   {[
//                     {
//                       name: "Hotel Yamnotri Dham",
//                       price: 880,
//                       rating: 4.2,
//                       address: "Near Prem Mandir",
//                     },
//                     {
//                       name: "Luxury Palace Vrindavan",
//                       price: 1259,
//                       rating: 4.8,
//                       address: "Raman Reti Road",
//                     },
//                     {
//                       name: "Krishna International",
//                       price: 1500,
//                       rating: 4.0,
//                       address: "Chhatikara Road",
//                     },
//                     {
//                       name: "Radha Residency",
//                       price: 2100,
//                       rating: 4.5,
//                       address: "Opposite Iskcon",
//                     },
//                   ].map((h, i) => (
//                     <div
//                       key={i}
//                       className="group rounded-2xl border border-gray-100 p-4 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
//                     >
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <h3 className="font-bold text-gray-800 text-base">
//                             {h.name}
//                           </h3>
//                           <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
//                             <MapIcon size={10} /> {h.address}
//                           </p>
//                         </div>
//                         <div className="flex items-center gap-1 bg-yellow-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-700">
//                           <Star size={10} className="fill-yellow-700" />{" "}
//                           {h.rating}
//                         </div>
//                       </div>
//                       <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
//                         <span className="text-gray-900 font-bold text-lg">
//                           ₹{h.price}{" "}
//                           <span className="text-xs text-gray-400 font-normal">
//                             /night
//                           </span>
//                         </span>
//                         <a
//                           href={`https://www.google.com/travel/search?q=${h.name}`}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm transition"
//                         >
//                           Book Now
//                         </a>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="mt-6 pt-6 border-t border-gray-100">
//                   <a
//                     href={`https://www.booking.com/searchresults.html?ss=Vrindavan&latitude=${location.lat}&longitude=${location.lng}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition shadow-lg"
//                   >
//                     Search More Live Availability 🔍
//                   </a>
//                 </div>
//               </div>
//             )}

//             {/* 4. AI GUIDE TAB */}
//             {activeTab === "guide" && (
//               <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-[600px]">
//                 {/* Header */}
//                 <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-4 flex items-center justify-between text-white">
//                   <div className="flex items-center gap-3">
//                     <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
//                       <Bot size={24} />
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-lg">Braj Sahayak AI</h3>
//                       <div className="flex items-center gap-1.5 opacity-90">
//                         <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
//                         <span className="text-xs font-medium">Online</span>
//                       </div>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => setChatHistory([])}
//                     className="text-white/70 hover:text-white"
//                   >
//                     <Trash2 size={18} />
//                   </button>
//                 </div>

//                 {/* Chat Area */}
//                 <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
//                   {chatHistory.map((msg, i) => (
//                     <div
//                       key={i}
//                       className={`flex w-full ${
//                         msg.type === "user" ? "justify-end" : "justify-start"
//                       }`}
//                     >
//                       <div
//                         className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-line ${
//                           msg.type === "user"
//                             ? "bg-gray-900 text-white rounded-tr-none"
//                             : "bg-white text-gray-800 rounded-tl-none border border-gray-200"
//                         }`}
//                       >
//                         {msg.text}
//                       </div>
//                     </div>
//                   ))}
//                   {isTyping && (
//                     <div className="text-xs text-gray-400 ml-4 animate-pulse flex items-center gap-1">
//                       <Sparkles size={12} /> Radha is thinking...
//                     </div>
//                   )}
//                   <div ref={chatEndRef} />
//                 </div>

//                 {/* Suggestion Chips & Input */}
//                 <div className="p-4 bg-white border-t border-gray-100">
//                   <div className="flex gap-2 mb-3 overflow-x-auto pb-2 no-scrollbar">
//                     {[
//                       "Banke Bihari Timings",
//                       "Best Food Spots",
//                       "History of Prem Mandir",
//                       "Monkey Safety",
//                     ].map((suggestion) => (
//                       <button
//                         key={suggestion}
//                         onClick={() => handleSendMessage(suggestion)}
//                         className="whitespace-nowrap px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full border border-orange-100 hover:bg-orange-100 transition"
//                       >
//                         {suggestion}
//                       </button>
//                     ))}
//                   </div>

//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
//                       placeholder="Ask about temples, food..."
//                       value={chatInput}
//                       onChange={(e) => setChatInput(e.target.value)}
//                       onKeyPress={(e) =>
//                         e.key === "Enter" && handleSendMessage()
//                       }
//                     />
//                     <button
//                       onClick={() => handleSendMessage()}
//                       className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition shadow-md"
//                     >
//                       <Send size={20} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* RIGHT MAP COLUMN */}
//           <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
//             <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
//               {/* Pass focusedLocation to MapComponent */}
//               <MapComponent
//                 userLocation={location}
//                 viewCenter={focusedLocation}
//                 route={plan?.route}
//               />
//             </div>
//           </div>
//         </div>

//         {/* --- BOOKING MODAL --- */}
//         {bookingModal.isOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
//             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
//               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
//                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
//                   <CheckCircle className="text-orange-500" size={20} /> Confirm
//                   Booking
//                 </h3>
//                 <button
//                   onClick={() =>
//                     setBookingModal({ ...bookingModal, isOpen: false })
//                   }
//                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>
//               <div className="p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-4">
//                   Booking with <br />
//                   <span className="font-bold text-gray-900 text-xl block mt-1">
//                     {bookingModal.providerName}
//                   </span>
//                 </p>
//                 <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
//                   <p className="text-xs font-bold text-orange-500 uppercase tracking-wide">
//                     Total Amount
//                   </p>
//                   <p className="text-3xl font-extrabold text-orange-700 mt-1">
//                     ₹{bookingModal.price}
//                   </p>
//                 </div>
//                 <button
//                   onClick={handleConfirmBooking}
//                   className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
//                 >
//                   <CheckCircle size={20} /> Confirm Booking
//                 </button>
//                 <p className="text-[10px] text-gray-400 mt-4">
//                   * Payment to be made directly to the provider.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* --- REVIEW MODAL --- */}
//         {reviewModal.isOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
//             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
//               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
//                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
//                   <Star className="text-yellow-400 fill-yellow-400" size={20} />{" "}
//                   Rate Driver
//                 </h3>
//                 <button
//                   onClick={() =>
//                     setReviewModal({ ...reviewModal, isOpen: false })
//                   }
//                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>
//               <div className="p-6">
//                 <p className="text-center text-gray-500 mb-6 text-sm">
//                   How was your experience with <br />
//                   <span className="font-bold text-gray-900 text-lg">
//                     {reviewModal.driverName}
//                   </span>
//                   ?
//                 </p>
//                 <div className="flex gap-3 justify-center mb-6">
//                   <button
//                     onClick={() =>
//                       setReviewModal({
//                         ...reviewModal,
//                         ratingType: "satisfied",
//                       })
//                     }
//                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
//                       reviewModal.ratingType === "satisfied"
//                         ? "border-green-500 bg-green-50 text-green-700"
//                         : "border-gray-100 text-gray-400"
//                     }`}
//                   >
//                     <ThumbsUp size={28} /> Satisfied
//                   </button>
//                   <button
//                     onClick={() =>
//                       setReviewModal({
//                         ...reviewModal,
//                         ratingType: "not_satisfied",
//                       })
//                     }
//                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
//                       reviewModal.ratingType === "not_satisfied"
//                         ? "border-red-500 bg-red-50 text-red-700"
//                         : "border-gray-100 text-gray-400"
//                     }`}
//                   >
//                     <ThumbsDown size={28} /> Not Satisfied
//                   </button>
//                 </div>
//                 <textarea
//                   className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm"
//                   rows="3"
//                   placeholder="Comments..."
//                   value={reviewComment}
//                   onChange={(e) => setReviewComment(e.target.value)}
//                 />
//                 <button
//                   onClick={handleSubmitReview}
//                   className="w-full bg-black text-white py-4 mt-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg"
//                 >
//                   Submit Review
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default Planner;
import React, { useState, useEffect, useContext, useRef } from "react";
import axios from "axios";
import MapComponent from "../components/MapComponent";
import Navbar from "../components/Navbar";
import AuthContext from "../context/AuthContext";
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
  const d = R * c;
  return d.toFixed(1);
};

const deg2rad = (deg) => {
  return deg * (Math.PI / 180);
};

const Planner = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("planner");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);

  // 📍 Location States
  const [location, setLocation] = useState(null);
  const [focusedLocation, setFocusedLocation] = useState(null);

  // Data States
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

  // ✨ UPDATED BOOKING STATE (With Source/Dest)
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    providerId: null,
    providerName: "",
    price: 500,
    source: "", // Added
    destination: "", // Added
  });

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  // 1. Get Real GPS Location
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
          const fallbackLoc = { lat: 27.565, lng: 77.6593 };
          setLocation(fallbackLoc);
          setFocusedLocation(fallbackLoc);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (activeTab === "transport") fetchTransportData();
  }, [activeTab, user.token]);

  const fetchTransportData = () => {
    const config = { headers: { Authorization: `Bearer ${user.token}` } };

    axios
      .get(`${API_URL}/api/bookings/drivers`, config)
      .then((res) => setProviders(res.data));

    axios
      .get(`${API_URL}/api/bookings/my`, config)
      .then((res) => setMyBookings(res.data));

    axios
      .get(`${API_URL}/api/admin/public-bus`)
      .then((res) => setGovtBuses(res.data));
  };

  const handleGenerate = async () => {
    if (!location) {
      alert("⚠️ Waiting for location... Please allow GPS access.");
      return;
    }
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
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
        {
          type: "ai",
          text: "⚠️ I am having trouble connecting to the network. Please try again.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // --- 📝 UPDATED BOOKING LOGIC ---
  const openBookingModal = (provider) => {
    // 1. Determine Default Price & Route
    let finalPrice = provider.price || 500;
    let defaultSource = "My Current Location";
    let defaultDest = "Vrindavan";

    // If driver has specific routes defined, pick the first one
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
      source: defaultSource, // Set dynamic source
      destination: defaultDest, // Set dynamic dest
    });
  };

  const handleConfirmBooking = async () => {
    setBookingModal({ ...bookingModal, isOpen: false });
    setLoading(true);

    try {
      await axios.post(
        `${API_URL}/api/bookings`,
        {
          providerId: bookingModal.providerId,
          amount: bookingModal.price,
          // 👇 NOW USING THE USER'S INPUT / DRIVER'S ROUTE
          source: bookingModal.source,
          destination: bookingModal.destination,
          date: new Date().toISOString(),
          isPaid: false,
          paymentId: null,
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      alert("✅ Booking Confirmed! Receipt sent to email.");
      fetchTransportData();
    } catch (err) {
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // --- REVIEW & REPORT ---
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
      <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen bg-gray-50 relative">
        {/* --- TAB SWITCHER --- */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 flex gap-1">
            {[
              { id: "planner", icon: Navigation, label: "Itinerary" },
              { id: "transport", icon: Bus, label: "Transport" },
              { id: "hotels", icon: Hotel, label: "Hotels" },
              { id: "guide", icon: Bot, label: "AI Guide" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? "bg-gray-900 text-white shadow-lg"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                <tab.icon size={18} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* LEFT CONTENT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            {/* 1. PLANNER TAB */}
            {activeTab === "planner" && (
              <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                  <Compass className="text-orange-600" /> Plan Your Yatra
                </h2>
                <div className="mb-4 text-xs text-gray-500 bg-blue-50 p-2 rounded-lg border border-blue-100 flex gap-2 items-center">
                  <Info size={14} className="text-blue-500" />
                  <span>Sorted by nearest to your location.</span>
                </div>
                <button
                  onClick={handleGenerate}
                  className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    "Show Optimized Route ✨"
                  )}
                </button>
                {plan?.route && (
                  <div className="mt-6 border-t border-gray-100 pt-6">
                    <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">
                      {plan.route.map((step, i) => (
                        <div
                          key={i}
                          onClick={() =>
                            handleTempleClick(step.temple.lat, step.temple.lng)
                          }
                          className="cursor-pointer group flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 hover:border-orange-200 transition"
                        >
                          <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200 group-hover:bg-orange-500 group-hover:text-white transition">
                            {i + 1}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-800 group-hover:text-orange-700 transition">
                              {step.temple.name}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                              <MapPin size={10} /> {step.distance} km from you
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. TRANSPORT TAB */}
            {activeTab === "transport" && (
              <div className="space-y-6">
                {/* My Rides */}
                {myBookings.length > 0 && (
                  <div className="bg-white p-6 rounded-3xl shadow-md border border-green-100 mb-6 relative overflow-hidden">
                    <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
                      <BadgeCheck size={18} /> Confirmed Bookings
                    </h3>
                    <div className="space-y-4">
                      {myBookings
                        .filter((b) => b.provider)
                        .map((b) => (
                          <div
                            key={b._id}
                            className="p-4 bg-green-50 rounded-2xl border border-green-100 mb-2"
                          >
                            <p className="font-bold text-gray-900">
                              {b.provider.name}
                            </p>
                            <div className="flex justify-between items-center mt-2">
                              <p className="text-xs text-gray-500">
                                {b.provider.vehicleNumber}
                              </p>
                              <button
                                onClick={() =>
                                  openReviewModal(
                                    b.provider._id,
                                    b.provider.name
                                  )
                                }
                                className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded font-bold hover:bg-green-200 transition"
                              >
                                Rate
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Govt Buses (Same as before) */}
                <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
                    <Bus className="text-blue-200" /> Govt. Bus
                  </h2>
                  <div className="space-y-3 relative z-10">
                    {govtBuses.map((bus) => (
                      <div
                        key={bus._id}
                        className="bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-sm flex justify-between"
                      >
                        <div>
                          <p className="font-bold">{bus.routeNumber}</p>
                          <p className="text-xs text-blue-100">
                            {bus.startPoint} ➝ {bus.endPoint}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">₹{bus.ticketPrice}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Private Drivers */}
                <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                  <h2 className="text-xl font-bold mb-4">Private Drivers</h2>
                  <div className="space-y-6">
                    {providers.map((p) => (
                      <div
                        key={p._id}
                        className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg flex items-center gap-2">
                              {p.name}{" "}
                              <BadgeCheck size={16} className="text-blue-500" />
                            </h3>
                            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                              {p.serviceType}
                            </span>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
                              <button
                                onClick={() =>
                                  openReviewModal(p._id, p.name, "satisfied")
                                }
                                className="text-green-700 px-2 py-1 text-xs font-bold flex gap-1 items-center hover:bg-green-100 rounded transition cursor-pointer"
                              >
                                <ThumbsUp size={12} /> {p.likes}
                              </button>
                              <button
                                onClick={() =>
                                  openReviewModal(
                                    p._id,
                                    p.name,
                                    "not_satisfied"
                                  )
                                }
                                className="text-red-600 px-2 py-1 text-xs font-bold flex gap-1 items-center hover:bg-red-100 rounded transition cursor-pointer"
                              >
                                <ThumbsDown size={12} /> {p.dislikes}
                              </button>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleReport(p._id)}
                                className="text-red-400 p-2 rounded-lg hover:bg-red-50"
                              >
                                <Flag size={16} />
                              </button>
                              <button
                                onClick={() => openBookingModal(p)}
                                className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg hover:bg-gray-800"
                              >
                                Book
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                          {p.availableRoutes?.length > 0 ? (
                            p.availableRoutes.map((r, i) => (
                              <div
                                key={i}
                                className="flex justify-between text-sm border-b border-gray-200 last:border-0 pb-1 mb-1"
                              >
                                <span className="flex items-center gap-2 text-gray-700">
                                  <MapPin
                                    size={12}
                                    className="text-orange-500"
                                  />{" "}
                                  {r.from} ➝ {r.to}
                                </span>
                                <span className="font-bold">₹{r.price}</span>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs italic text-gray-400">
                              Call for rates
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. HOTELS TAB (Keep existing code) */}
            {activeTab === "hotels" && (
              <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Hotel className="text-purple-500" /> Top Stays
                  </h2>
                  <a
                    href={`http://googleusercontent.com/maps.google.com/?q=Hotels+in+Vrindavan`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline bg-blue-50 px-3 py-1 rounded-full"
                  >
                    View Map <ExternalLink size={12} />
                  </a>
                </div>
                {/* ... (Keep existing hotel list logic) ... */}
                <div className="space-y-4">
                  {[
                    {
                      name: "Hotel Yamnotri Dham",
                      price: 880,
                      rating: 4.2,
                      address: "Near Prem Mandir",
                    },
                  ].map((h, i) => (
                    <div
                      key={i}
                      className="group rounded-2xl border border-gray-100 p-4 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-800 text-base">
                            {h.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                            <MapIcon size={10} /> {h.address}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-700">
                          <Star size={10} className="fill-yellow-700" />{" "}
                          {h.rating}
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
                        <span className="text-gray-900 font-bold text-lg">
                          ₹{h.price}{" "}
                          <span className="text-xs text-gray-400 font-normal">
                            /night
                          </span>
                        </span>
                        <a
                          href={`https://www.google.com/travel/search?q=${h.name}`}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm transition"
                        >
                          Book Now
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. AI GUIDE TAB (Keep existing code) */}
            {activeTab === "guide" && (
              // ... (Keep existing AI Chat logic) ...
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-[600px]">
                {/* ... Header, Chat Area, Input ... */}
                <div className="p-4 bg-white border-t border-gray-100">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                      placeholder="Ask about temples..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition shadow-md"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT MAP COLUMN */}
          <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
            <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
              <MapComponent
                userLocation={location}
                viewCenter={focusedLocation}
                route={plan?.route}
              />
            </div>
          </div>
        </div>

        {/* --- BOOKING MODAL (UPDATED WITH INPUTS) --- */}
        {bookingModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
              <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                  <CheckCircle className="text-orange-500" size={20} /> Confirm
                  Booking
                </h3>
                <button
                  onClick={() =>
                    setBookingModal({ ...bookingModal, isOpen: false })
                  }
                  className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 text-center space-y-4">
                <p className="text-gray-500 text-sm">
                  Booking with{" "}
                  <span className="font-bold text-gray-900">
                    {bookingModal.providerName}
                  </span>
                </p>

                {/* 📝 EDITABLE LOCATIONS */}
                <div className="text-left space-y-3">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">
                      Pickup Location
                    </label>
                    <input
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-500"
                      value={bookingModal.source}
                      onChange={(e) =>
                        setBookingModal({
                          ...bookingModal,
                          source: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">
                      Drop Location
                    </label>
                    <input
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-500"
                      value={bookingModal.destination}
                      onChange={(e) =>
                        setBookingModal({
                          ...bookingModal,
                          destination: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                  <p className="text-xs font-bold text-orange-500 uppercase tracking-wide">
                    Total Amount
                  </p>
                  <p className="text-3xl font-extrabold text-orange-700 mt-1">
                    ₹{bookingModal.price}
                  </p>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
                >
                  <CheckCircle size={20} /> Confirm Booking
                </button>
                <p className="text-[10px] text-gray-400">
                  * Payment to be made directly to the provider.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* --- REVIEW MODAL --- */}
        {reviewModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
              <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />{" "}
                  Rate Driver
                </h3>
                <button
                  onClick={() =>
                    setReviewModal({ ...reviewModal, isOpen: false })
                  }
                  className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6">
                <p className="text-center text-gray-500 mb-6 text-sm">
                  How was your experience with <br />
                  <span className="font-bold text-gray-900 text-lg">
                    {reviewModal.driverName}
                  </span>
                  ?
                </p>
                <div className="flex gap-3 justify-center mb-6">
                  <button
                    onClick={() =>
                      setReviewModal({
                        ...reviewModal,
                        ratingType: "satisfied",
                      })
                    }
                    className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
                      reviewModal.ratingType === "satisfied"
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-100 text-gray-400"
                    }`}
                  >
                    <ThumbsUp size={28} /> Satisfied
                  </button>
                  <button
                    onClick={() =>
                      setReviewModal({
                        ...reviewModal,
                        ratingType: "not_satisfied",
                      })
                    }
                    className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
                      reviewModal.ratingType === "not_satisfied"
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-gray-100 text-gray-400"
                    }`}
                  >
                    <ThumbsDown size={28} /> Not Satisfied
                  </button>
                </div>
                <textarea
                  className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm"
                  rows="3"
                  placeholder="Comments..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
                <button
                  onClick={handleSubmitReview}
                  className="w-full bg-black text-white py-4 mt-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Planner;