// // // // import React, { useState, useEffect, useContext } from "react";
// // // // import axios from "axios";
// // // // import MapComponent from "../components/MapComponent";
// // // // import Navbar from "../components/Navbar";
// // // // import AuthContext from "../context/AuthContext";
// // // // import {
// // // //   Navigation,
// // // //   Bus,
// // // //   Hotel,
// // // //   Phone,
// // // //   Loader,
// // // //   Compass,
// // // //   Car,
// // // //   BadgeCheck,
// // // //   ExternalLink,
// // // //   MapPin,
// // // //   Ticket,
// // // //   ThumbsUp,
// // // //   ThumbsDown,
// // // //   Flag,
// // // //   MessageSquare,
// // // //   X,
// // // //   Star,
// // // //   Map as MapIcon,
// // // // } from "lucide-react";

// // // // const Planner = () => {
// // // //   const { user } = useContext(AuthContext);
// // // //   const [activeTab, setActiveTab] = useState("planner");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [plan, setPlan] = useState(null);
// // // //   const [location, setLocation] = useState({ lat: 27.565, lng: 77.6593 });

// // // //   // Data States
// // // //   const [providers, setProviders] = useState([]);
// // // //   const [govtBuses, setGovtBuses] = useState([]);
// // // //   const [myBookings, setMyBookings] = useState([]);

// // // //   // Review Modal State
// // // //   const [reviewModal, setReviewModal] = useState({
// // // //     isOpen: false,
// // // //     driverId: null,
// // // //     driverName: "",
// // // //     ratingType: "satisfied", // 'satisfied' | 'not_satisfied'
// // // //   });
// // // //   const [reviewComment, setReviewComment] = useState("");

// // // //   // 1. GPS Location
// // // //   useEffect(() => {
// // // //     if (navigator.geolocation) {
// // // //       navigator.geolocation.getCurrentPosition((pos) => {
// // // //         setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
// // // //       });
// // // //     }
// // // //   }, []);

// // // //   // 2. Fetch Data based on Tab
// // // //   useEffect(() => {
// // // //     if (activeTab === "transport") {
// // // //       fetchTransportData();
// // // //     }
// // // //   }, [activeTab, user.token]);

// // // //   const fetchTransportData = () => {
// // // //     const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // // //     axios
// // // //       .get("http://localhost:5000/api/bookings/drivers", config)
// // // //       .then((res) => setProviders(res.data));
// // // //     axios
// // // //       .get("http://localhost:5000/api/bookings/my", config)
// // // //       .then((res) => setMyBookings(res.data));
// // // //     axios
// // // //       .get("http://localhost:5000/api/admin/public-bus")
// // // //       .then((res) => setGovtBuses(res.data));
// // // //   };

// // // //   // 3. Plan Route
// // // //   const handleGenerate = async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await axios.post("http://localhost:5000/api/plan/generate", {
// // // //         userLat: location.lat,
// // // //         userLng: location.lng,
// // // //       });
// // // //       setPlan(res.data);
// // // //       if (res.data.source === "OSM (Live)")
// // // //         alert("⚡ New area detected! Data fetched live.");
// // // //     } catch (err) {
// // // //       alert("Planning failed. Try again.");
// // // //     }
// // // //     setLoading(false);
// // // //   };

// // // //   // 4. Book Driver
// // // //   const handleBookDriver = async (e, providerId) => {
// // // //     if (e) e.preventDefault();
// // // //     if (!window.confirm("Confirm Booking?")) return;
// // // //     try {
// // // //       await axios.post(
// // // //         "http://localhost:5000/api/bookings",
// // // //         { providerId },
// // // //         { headers: { Authorization: `Bearer ${user.token}` } }
// // // //       );
// // // //       alert("✅ Booking Confirmed!");
// // // //       fetchTransportData(); // Refresh list
// // // //     } catch (err) {
// // // //       alert("Booking failed.");
// // // //     }
// // // //   };

// // // //   // 5. Open Review Modal
// // // //   const openReviewModal = (driverId, driverName, type = "satisfied") => {
// // // //     setReviewModal({ isOpen: true, driverId, driverName, ratingType: type });
// // // //     setReviewComment(""); // Reset comment
// // // //   };

// // // //   // 6. Submit Review
// // // //   const handleSubmitReview = async () => {
// // // //     if (!reviewModal.driverId) return;
// // // //     try {
// // // //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // // //       await axios.post(
// // // //         `http://localhost:5000/api/bookings/rate/${reviewModal.driverId}`,
// // // //         { satisfaction: reviewModal.ratingType, comment: reviewComment },
// // // //         config
// // // //       );
// // // //       setReviewModal({ ...reviewModal, isOpen: false });
// // // //       fetchTransportData(); // Refresh to show updated likes
// // // //       alert("✅ Review Submitted Successfully!");
// // // //     } catch (err) {
// // // //       alert("Failed to submit review.");
// // // //     }
// // // //   };

// // // //   // 7. Report Driver
// // // //   const handleReport = async (providerId) => {
// // // //     const reason = window.prompt(
// // // //       "⚠️ Report Driver\nDescribe the issue (e.g. Rude, Overcharging):"
// // // //     );
// // // //     if (!reason) return;
// // // //     try {
// // // //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // // //       await axios.post(
// // // //         `http://localhost:5000/api/bookings/report/${providerId}`,
// // // //         { reason },
// // // //         config
// // // //       );
// // // //       alert("🚨 Complaint Submitted. Admin will review.");
// // // //     } catch (err) {
// // // //       alert("Failed to submit report.");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <>
// // // //       <Navbar />
// // // //       <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen bg-gray-50 relative">
// // // //         {/* --- TAB SWITCHER --- */}
// // // //         <div className="flex justify-center mb-8">
// // // //           <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 flex gap-1">
// // // //             {[
// // // //               { id: "planner", icon: Navigation, label: "Itinerary" },
// // // //               { id: "transport", icon: Bus, label: "Transport" },
// // // //               { id: "hotels", icon: Hotel, label: "Hotels" },
// // // //             ].map((tab) => (
// // // //               <button
// // // //                 key={tab.id}
// // // //                 onClick={() => setActiveTab(tab.id)}
// // // //                 className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
// // // //                   activeTab === tab.id
// // // //                     ? "bg-gray-900 text-white shadow-lg"
// // // //                     : "text-gray-500 hover:bg-gray-100"
// // // //                 }`}
// // // //               >
// // // //                 <tab.icon size={18} /> {tab.label}
// // // //               </button>
// // // //             ))}
// // // //           </div>
// // // //         </div>

// // // //         <div className="grid lg:grid-cols-12 gap-8">
// // // //           {/* LEFT CONTENT COLUMN */}
// // // //           <div className="lg:col-span-4 space-y-6">
// // // //             {/* 1. PLANNER TAB */}
// // // //             {activeTab === "planner" && (
// // // //               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// // // //                 <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
// // // //                   <Compass className="text-orange-600" /> Plan Your Yatra
// // // //                 </h2>
// // // //                 <button
// // // //                   onClick={handleGenerate}
// // // //                   className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition flex justify-center items-center gap-2"
// // // //                 >
// // // //                   {loading ? (
// // // //                     <Loader className="animate-spin" />
// // // //                   ) : (
// // // //                     "Show Optimized Route ✨"
// // // //                   )}
// // // //                 </button>
// // // //                 {plan?.route && (
// // // //                   <div className="mt-6 border-t border-gray-100 pt-6">
// // // //                     <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">
// // // //                       {plan.route.map((step, i) => (
// // // //                         <div
// // // //                           key={i}
// // // //                           className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 transition"
// // // //                         >
// // // //                           <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200">
// // // //                             {i + 1}
// // // //                           </div>
// // // //                           <div>
// // // //                             <h4 className="font-bold text-gray-800">
// // // //                               {step.temple.name}
// // // //                             </h4>
// // // //                             <p className="text-xs text-gray-500 mt-1">
// // // //                               📍 {step.distance} km away
// // // //                             </p>
// // // //                           </div>
// // // //                         </div>
// // // //                       ))}
// // // //                     </div>
// // // //                   </div>
// // // //                 )}
// // // //               </div>
// // // //             )}

// // // //             {/* 2. TRANSPORT TAB */}
// // // //             {activeTab === "transport" && (
// // // //               <div className="space-y-6">
// // // //                 {/* A. My Rides */}
// // // //                 {myBookings.length > 0 && (
// // // //                   <div className="bg-white p-6 rounded-3xl shadow-md border border-green-100 mb-6 relative overflow-hidden">
// // // //                     <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
// // // //                     <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
// // // //                       <BadgeCheck size={18} /> Confirmed Bookings
// // // //                     </h3>
// // // //                     <div className="space-y-4">
// // // //                       {myBookings
// // // //                         .filter((b) => b.provider) // Safety Check
// // // //                         .map((b) => (
// // // //                           <div
// // // //                             key={b._id}
// // // //                             className="p-4 bg-green-50 rounded-2xl border border-green-100 hover:shadow-md transition"
// // // //                           >
// // // //                             <div className="flex justify-between items-start mb-2">
// // // //                               <div>
// // // //                                 <p className="font-bold text-gray-900 text-base">
// // // //                                   {b.provider.name}
// // // //                                 </p>
// // // //                                 <span className="text-[10px] uppercase font-bold text-green-700 bg-white px-2 py-0.5 rounded border border-green-200">
// // // //                                   {b.provider.serviceType}
// // // //                                 </span>
// // // //                               </div>
// // // //                               <button
// // // //                                 onClick={() =>
// // // //                                   openReviewModal(
// // // //                                     b.provider._id,
// // // //                                     b.provider.name,
// // // //                                     "satisfied"
// // // //                                   )
// // // //                                 }
// // // //                                 className="text-[10px] font-bold bg-green-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-green-700 shadow-sm"
// // // //                               >
// // // //                                 <MessageSquare size={10} /> Rate
// // // //                               </button>
// // // //                             </div>
// // // //                             <div className="flex justify-between items-center text-sm mt-3 pt-3 border-t border-green-200/50">
// // // //                               <div className="flex items-center gap-2 text-gray-600 font-medium">
// // // //                                 <Car size={16} className="text-gray-400" />{" "}
// // // //                                 {b.provider.vehicleNumber}
// // // //                               </div>
// // // //                               <div className="flex items-center gap-2 text-green-700 font-bold bg-white px-3 py-1 rounded-lg shadow-sm">
// // // //                                 <Phone size={14} /> {b.provider.phone}
// // // //                               </div>
// // // //                             </div>
// // // //                           </div>
// // // //                         ))}
// // // //                     </div>
// // // //                   </div>
// // // //                 )}

// // // //                 {/* B. Official Bus */}
// // // //                 <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
// // // //                   <div className="absolute -right-10 -top-10 bg-white/10 w-40 h-40 rounded-full blur-3xl"></div>
// // // //                   <h2 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
// // // //                     <Bus className="text-blue-200" /> Govt. Bus Schedules
// // // //                   </h2>
// // // //                   <div className="space-y-3 relative z-10">
// // // //                     {govtBuses.map((bus) => (
// // // //                       <div
// // // //                         key={bus._id}
// // // //                         className="bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-sm"
// // // //                       >
// // // //                         <div className="flex justify-between items-start">
// // // //                           <div>
// // // //                             <h3 className="font-bold text-lg flex items-center gap-2">
// // // //                               <Ticket size={16} /> {bus.routeNumber}
// // // //                             </h3>
// // // //                             <p className="text-xs text-blue-100 mt-1">
// // // //                               {bus.startPoint} ➝ {bus.endPoint}
// // // //                             </p>
// // // //                           </div>
// // // //                           <div className="text-right">
// // // //                             <span className="block font-bold text-xl">
// // // //                               ₹{bus.ticketPrice}
// // // //                             </span>
// // // //                             <span className="text-xs text-blue-200">
// // // //                               {bus.frequency}
// // // //                             </span>
// // // //                           </div>
// // // //                         </div>
// // // //                       </div>
// // // //                     ))}
// // // //                   </div>
// // // //                 </div>

// // // //                 {/* C. Private Drivers List */}
// // // //                 <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// // // //                   <h2 className="text-xl font-bold mb-4">Private Drivers</h2>
// // // //                   <div className="space-y-6">
// // // //                     {providers.map((p) => (
// // // //                       <div
// // // //                         key={p._id}
// // // //                         className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition"
// // // //                       >
// // // //                         <div className="flex justify-between items-start mb-3">
// // // //                           <div>
// // // //                             <h3 className="font-bold text-lg flex items-center gap-2">
// // // //                               {p.name}{" "}
// // // //                               <BadgeCheck size={16} className="text-blue-500" />
// // // //                             </h3>
// // // //                             <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
// // // //                               {p.serviceType}
// // // //                             </span>
// // // //                           </div>
// // // //                           <div className="flex flex-col items-end gap-2">
// // // //                             <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
// // // //                               <button
// // // //                                 onClick={() =>
// // // //                                   openReviewModal(p._id, p.name, "satisfied")
// // // //                                 }
// // // //                                 className="text-green-700 px-2 py-1 rounded flex items-center gap-1 font-bold text-xs hover:bg-green-100"
// // // //                               >
// // // //                                 <ThumbsUp size={12} /> {p.likes}
// // // //                               </button>
// // // //                               <div className="w-[1px] h-4 bg-gray-300"></div>
// // // //                               <button
// // // //                                 onClick={() =>
// // // //                                   openReviewModal(
// // // //                                     p._id,
// // // //                                     p.name,
// // // //                                     "not_satisfied"
// // // //                                   )
// // // //                                 }
// // // //                                 className="text-red-600 px-2 py-1 rounded flex items-center gap-1 font-bold text-xs hover:bg-red-100"
// // // //                               >
// // // //                                 <ThumbsDown size={12} /> {p.dislikes}
// // // //                               </button>
// // // //                             </div>
// // // //                             <div className="flex gap-2">
// // // //                               <button
// // // //                                 onClick={() => handleReport(p._id)}
// // // //                                 className="text-red-400 p-2 rounded-lg hover:bg-red-50 bg-red-50/50"
// // // //                                 title="Report Issue"
// // // //                               >
// // // //                                 <Flag size={16} />
// // // //                               </button>
// // // //                               <button
// // // //                                 onClick={(e) => handleBookDriver(e, p._id)}
// // // //                                 className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg hover:bg-gray-800 transition"
// // // //                               >
// // // //                                 Book
// // // //                               </button>
// // // //                             </div>
// // // //                           </div>
// // // //                         </div>

// // // //                         {/* Routes Table */}
// // // //                         <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
// // // //                           <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-2">
// // // //                             Available Routes
// // // //                           </h4>
// // // //                           {p.availableRoutes?.length > 0 ? (
// // // //                             <div className="space-y-2">
// // // //                               {p.availableRoutes.map((r, i) => (
// // // //                                 <div
// // // //                                   key={i}
// // // //                                   className="flex justify-between text-sm items-center border-b border-gray-200 last:border-0 pb-1"
// // // //                                 >
// // // //                                   <span className="flex items-center gap-2 text-gray-700">
// // // //                                     <MapPin
// // // //                                       size={12}
// // // //                                       className="text-orange-500"
// // // //                                     />{" "}
// // // //                                     {r.from} ➝ {r.to}
// // // //                                   </span>
// // // //                                   <span className="font-bold text-black bg-white px-2 py-0.5 rounded border shadow-sm">
// // // //                                     ₹{r.price}
// // // //                                   </span>
// // // //                                 </div>
// // // //                               ))}
// // // //                             </div>
// // // //                           ) : (
// // // //                             <p className="text-xs text-gray-400 italic">
// // // //                               Call for rates.
// // // //                             </p>
// // // //                           )}
// // // //                         </div>

// // // //                         {/* Contact Strip */}
// // // //                         <div className="mt-3 flex items-center justify-between text-xs font-bold text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
// // // //                           <span className="flex items-center gap-2">
// // // //                             <Car size={14} className="text-gray-400" />{" "}
// // // //                             {p.vehicleNumber || "Hidden"}
// // // //                           </span>
// // // //                           <span className="flex items-center gap-2">
// // // //                             <Phone size={14} className="text-gray-400" />{" "}
// // // //                             {p.phone || "Hidden"}
// // // //                           </span>
// // // //                         </div>
// // // //                       </div>
// // // //                     ))}
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             )}

// // // //             {/* 3. HOTELS TAB (WITH "FIND MORE" BUTTON) */}
// // // //             {activeTab === "hotels" && (
// // // //               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// // // //                 <div className="flex justify-between items-center mb-6">
// // // //                   <h2 className="text-xl font-bold flex items-center gap-2">
// // // //                     <Hotel className="text-purple-500" /> Top Stays
// // // //                   </h2>
// // // //                   <a
// // // //                     href={`http://googleusercontent.com/maps.google.com/?q=Hotels+in+Vrindavan`}
// // // //                     target="_blank"
// // // //                     rel="noreferrer"
// // // //                     className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline bg-blue-50 px-3 py-1 rounded-full"
// // // //                   >
// // // //                     View Map <ExternalLink size={12} />
// // // //                   </a>
// // // //                 </div>

// // // //                 {/* STORED HOTELS LIST */}
// // // //                 <div className="space-y-4">
// // // //                   {[
// // // //                     {
// // // //                       name: "Hotel Yamnotri Dham",
// // // //                       price: 880,
// // // //                       rating: 4.2,
// // // //                       address: "Near Prem Mandir",
// // // //                     },
// // // //                     {
// // // //                       name: "Luxury Palace Vrindavan",
// // // //                       price: 1259,
// // // //                       rating: 4.8,
// // // //                       address: "Raman Reti Road",
// // // //                     },
// // // //                     {
// // // //                       name: "Krishna International",
// // // //                       price: 1500,
// // // //                       rating: 4.0,
// // // //                       address: "Chhatikara Road",
// // // //                     },
// // // //                     {
// // // //                       name: "Radha Residency",
// // // //                       price: 2100,
// // // //                       rating: 4.5,
// // // //                       address: "Opposite Iskcon",
// // // //                     },
// // // //                   ].map((h, i) => (
// // // //                     <div
// // // //                       key={i}
// // // //                       className="group rounded-2xl border border-gray-100 p-4 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
// // // //                     >
// // // //                       <div className="flex justify-between items-start">
// // // //                         <div>
// // // //                           <h3 className="font-bold text-gray-800 text-base">
// // // //                             {h.name}
// // // //                           </h3>
// // // //                           <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
// // // //                             <MapIcon size={10} /> {h.address}
// // // //                           </p>
// // // //                         </div>
// // // //                         <div className="flex items-center gap-1 bg-yellow-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-700">
// // // //                           <Star size={10} className="fill-yellow-700" />{" "}
// // // //                           {h.rating}
// // // //                         </div>
// // // //                       </div>

// // // //                       <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
// // // //                         <span className="text-gray-900 font-bold text-lg">
// // // //                           ₹{h.price}{" "}
// // // //                           <span className="text-xs text-gray-400 font-normal">
// // // //                             /night
// // // //                           </span>
// // // //                         </span>
// // // //                         <a
// // // //                           href={`https://www.google.com/travel/search?q=${h.name}`}
// // // //                           target="_blank"
// // // //                           rel="noreferrer"
// // // //                           className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm transition"
// // // //                         >
// // // //                           Book Now
// // // //                         </a>
// // // //                       </div>
// // // //                     </div>
// // // //                   ))}
// // // //                 </div>

// // // //                 {/* FIND MORE BUTTON */}
// // // //                 <div className="mt-6 pt-6 border-t border-gray-100">
// // // //                   <a
// // // //                     href={`https://www.booking.com/searchresults.html?ss=Vrindavan&latitude=${location.lat}&longitude=${location.lng}`}
// // // //                     target="_blank"
// // // //                     rel="noreferrer"
// // // //                     className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition shadow-lg"
// // // //                   >
// // // //                     Search More Live Availability 🔍
// // // //                   </a>
// // // //                 </div>
// // // //               </div>
// // // //             )}
// // // //           </div>

// // // //           {/* RIGHT MAP COLUMN */}
// // // //           <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
// // // //             <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
// // // //               <MapComponent userLocation={location} route={plan?.route} />
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* --- REVIEW MODAL --- */}
// // // //         {reviewModal.isOpen && (
// // // //           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
// // // //             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
// // // //               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
// // // //                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
// // // //                   <Star className="text-yellow-400 fill-yellow-400" size={20} />{" "}
// // // //                   Rate Driver
// // // //                 </h3>
// // // //                 <button
// // // //                   onClick={() =>
// // // //                     setReviewModal({ ...reviewModal, isOpen: false })
// // // //                   }
// // // //                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
// // // //                 >
// // // //                   <X size={18} />
// // // //                 </button>
// // // //               </div>
// // // //               <div className="p-6">
// // // //                 <p className="text-center text-gray-500 mb-6 text-sm">
// // // //                   How was your experience with <br />
// // // //                   <span className="font-bold text-gray-900 text-lg">
// // // //                     {reviewModal.driverName}
// // // //                   </span>
// // // //                   ?
// // // //                 </p>

// // // //                 <div className="flex gap-3 justify-center mb-6">
// // // //                   <button
// // // //                     onClick={() =>
// // // //                       setReviewModal({
// // // //                         ...reviewModal,
// // // //                         ratingType: "satisfied",
// // // //                       })
// // // //                     }
// // // //                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
// // // //                       reviewModal.ratingType === "satisfied"
// // // //                         ? "border-green-500 bg-green-50 text-green-700 shadow-inner"
// // // //                         : "border-gray-100 bg-white text-gray-400 hover:border-green-200 hover:bg-gray-50"
// // // //                     }`}
// // // //                   >
// // // //                     <ThumbsUp
// // // //                       size={28}
// // // //                       className={
// // // //                         reviewModal.ratingType === "satisfied"
// // // //                           ? "fill-green-600"
// // // //                           : ""
// // // //                       }
// // // //                     />
// // // //                     Satisfied
// // // //                   </button>
// // // //                   <button
// // // //                     onClick={() =>
// // // //                       setReviewModal({
// // // //                         ...reviewModal,
// // // //                         ratingType: "not_satisfied",
// // // //                       })
// // // //                     }
// // // //                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
// // // //                       reviewModal.ratingType === "not_satisfied"
// // // //                         ? "border-red-500 bg-red-50 text-red-700 shadow-inner"
// // // //                         : "border-gray-100 bg-white text-gray-400 hover:border-red-200 hover:bg-gray-50"
// // // //                     }`}
// // // //                   >
// // // //                     <ThumbsDown
// // // //                       size={28}
// // // //                       className={
// // // //                         reviewModal.ratingType === "not_satisfied"
// // // //                           ? "fill-red-600"
// // // //                           : ""
// // // //                       }
// // // //                     />
// // // //                     Not Satisfied
// // // //                   </button>
// // // //                 </div>

// // // //                 <div className="mb-4">
// // // //                   <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
// // // //                     Add a comment (Optional)
// // // //                   </label>
// // // //                   <textarea
// // // //                     className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm transition-all"
// // // //                     rows="3"
// // // //                     placeholder="Tell us about your experience..."
// // // //                     value={reviewComment}
// // // //                     onChange={(e) => setReviewComment(e.target.value)}
// // // //                   />
// // // //                 </div>

// // // //                 <button
// // // //                   onClick={handleSubmitReview}
// // // //                   className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg flex justify-center items-center gap-2"
// // // //                 >
// // // //                   Submit Review
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </>
// // // //   );
// // // // };
// // // // export default Planner;
// // // import React, { useState, useEffect, useContext } from "react";
// // // import axios from "axios";
// // // import MapComponent from "../components/MapComponent";
// // // import Navbar from "../components/Navbar";
// // // import AuthContext from "../context/AuthContext";
// // // import {
// // //   Navigation,
// // //   Bus,
// // //   Hotel,
// // //   Phone,
// // //   Loader,
// // //   Compass,
// // //   Car,
// // //   BadgeCheck,
// // //   ExternalLink,
// // //   MapPin,
// // //   Ticket,
// // //   ThumbsUp,
// // //   ThumbsDown,
// // //   Flag,
// // //   MessageSquare,
// // //   X,
// // //   Star,
// // //   Map as MapIcon,
// // //   CreditCard,
// // //   Wallet,
// // // } from "lucide-react";

// // // const Planner = () => {
// // //   const { user } = useContext(AuthContext);
// // //   const [activeTab, setActiveTab] = useState("planner");
// // //   const [loading, setLoading] = useState(false);
// // //   const [plan, setPlan] = useState(null);
// // //   const [location, setLocation] = useState({ lat: 27.565, lng: 77.6593 });

// // //   // Data States
// // //   const [providers, setProviders] = useState([]);
// // //   const [govtBuses, setGovtBuses] = useState([]);
// // //   const [myBookings, setMyBookings] = useState([]);

// // //   // --- MODAL STATES ---
// // //   // 1. Review Modal
// // //   const [reviewModal, setReviewModal] = useState({
// // //     isOpen: false,
// // //     driverId: null,
// // //     driverName: "",
// // //     ratingType: "satisfied",
// // //   });
// // //   const [reviewComment, setReviewComment] = useState("");

// // //   // 2. Booking Modal (New ✨)
// // //   const [bookingModal, setBookingModal] = useState({
// // //     isOpen: false,
// // //     providerId: null,
// // //     providerName: "",
// // //     price: 500, // Default base price or dynamic from provider
// // //   });

// // //   // GPS & Data Fetching
// // //   useEffect(() => {
// // //     if (navigator.geolocation) {
// // //       navigator.geolocation.getCurrentPosition((pos) => {
// // //         setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
// // //       });
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     if (activeTab === "transport") fetchTransportData();
// // //   }, [activeTab, user.token]);

// // //   const fetchTransportData = () => {
// // //     const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // //     axios
// // //       .get("http://localhost:5000/api/bookings/drivers", config)
// // //       .then((res) => setProviders(res.data));
// // //     axios
// // //       .get("http://localhost:5000/api/bookings/my", config)
// // //       .then((res) => setMyBookings(res.data));
// // //     axios
// // //       .get("http://localhost:5000/api/admin/public-bus")
// // //       .then((res) => setGovtBuses(res.data));
// // //   };

// // //   const handleGenerate = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await axios.post("http://localhost:5000/api/plan/generate", {
// // //         userLat: location.lat,
// // //         userLng: location.lng,
// // //       });
// // //       setPlan(res.data);
// // //     } catch (err) {
// // //       alert("Planning failed. Try again.");
// // //     }
// // //     setLoading(false);
// // //   };

// // //   // --- BOOKING LOGIC ---

// // //   // 1. Open Booking Modal
// // //   const openBookingModal = (provider) => {
// // //     // You can set price dynamically based on provider data if available
// // //     // For now using a fixed estimate or provider.rate if exists
// // //     setBookingModal({
// // //       isOpen: true,
// // //       providerId: provider._id,
// // //       providerName: provider.name,
// // //       price: provider.rate || 500, // Fallback to 500 if no rate
// // //     });
// // //   };

// // //   // 2. Load Razorpay Script
// // //   const loadRazorpay = () => {
// // //     return new Promise((resolve) => {
// // //       const script = document.createElement("script");
// // //       script.src = "https://checkout.razorpay.com/v1/checkout.js";
// // //       script.onload = () => resolve(true);
// // //       script.onerror = () => resolve(false);
// // //       document.body.appendChild(script);
// // //     });
// // //   };

// // //   // 3. Handle Online Payment (Pay Now)
// // //   const handleOnlinePayment = async () => {
// // //     const isLoaded = await loadRazorpay();
// // //     if (!isLoaded) {
// // //       alert("Razorpay SDK failed to load. Check internet.");
// // //       return;
// // //     }

// // //     try {
// // //       // A. Create Order
// // //       const { data: order } = await axios.post(
// // //         "http://localhost:5000/api/payment/create-order",
// // //         { amount: bookingModal.price },
// // //         { headers: { Authorization: `Bearer ${user.token}` } }
// // //       );

// // //       // B. Open Options
// // //       const options = {
// // //         key: process.env.REACT_APP_RAZORPAY_KEY_ID || "rzp_test_YOUR_KEY_HERE", // Replace with your Test Key ID
// // //         amount: order.amount,
// // //         currency: order.currency,
// // //         name: "Braj Darshan",
// // //         description: `Booking with ${bookingModal.providerName}`,
// // //         order_id: order.id,
// // //         handler: async function (response) {
// // //           // C. Verify & Book
// // //           await axios.post(
// // //             "http://localhost:5000/api/payment/verify",
// // //             {
// // //               razorpay_order_id: response.razorpay_order_id,
// // //               razorpay_payment_id: response.razorpay_payment_id,
// // //               razorpay_signature: response.razorpay_signature,
// // //             },
// // //             { headers: { Authorization: `Bearer ${user.token}` } }
// // //           );

// // //           // D. Create Booking Record (Paid)
// // //           await finalizeBooking("paid", response.razorpay_payment_id);
// // //         },
// // //         prefill: {
// // //           name: user.name,
// // //           email: user.email,
// // //         },
// // //         theme: { color: "#ea580c" },
// // //       };

// // //       const rzp = new window.Razorpay(options);
// // //       rzp.open();
// // //     } catch (err) {
// // //       alert("Payment initiation failed.");
// // //     }
// // //   };

// // //   // 4. Handle Cash Booking (Pay Later)
// // //   const handleCashBooking = async () => {
// // //     await finalizeBooking("pending", null);
// // //   };

// // //   // 5. Common Booking API Call
// // //   const finalizeBooking = async (paymentStatus, paymentId) => {
// // //     try {
// // //       await axios.post(
// // //         "http://localhost:5000/api/bookings",
// // //         {
// // //           providerId: bookingModal.providerId,
// // //           amount: bookingModal.price,
// // //           isPaid: paymentStatus === "paid",
// // //           paymentId: paymentId,
// // //           // Add default route info if needed
// // //           source: "Current Location",
// // //           destination: "Vrindavan Tour",
// // //           date: new Date().toISOString(),
// // //         },
// // //         { headers: { Authorization: `Bearer ${user.token}` } }
// // //       );

// // //       alert(
// // //         paymentStatus === "paid"
// // //           ? "✅ Payment Successful! Booking Confirmed."
// // //           : "✅ Booking Confirmed! Pay driver later."
// // //       );
// // //       setBookingModal({ ...bookingModal, isOpen: false });
// // //       fetchTransportData();
// // //     } catch (err) {
// // //       alert("Booking failed.");
// // //     }
// // //   };

// // //   // --- REVIEW LOGIC ---
// // //   const openReviewModal = (driverId, driverName, type = "satisfied") => {
// // //     setReviewModal({ isOpen: true, driverId, driverName, ratingType: type });
// // //     setReviewComment("");
// // //   };

// // //   const handleSubmitReview = async () => {
// // //     if (!reviewModal.driverId) return;
// // //     try {
// // //       await axios.post(
// // //         `http://localhost:5000/api/bookings/rate/${reviewModal.driverId}`,
// // //         { satisfaction: reviewModal.ratingType, comment: reviewComment },
// // //         { headers: { Authorization: `Bearer ${user.token}` } }
// // //       );
// // //       setReviewModal({ ...reviewModal, isOpen: false });
// // //       fetchTransportData();
// // //       alert("✅ Review Submitted Successfully!");
// // //     } catch (err) {
// // //       alert("Failed to submit review.");
// // //     }
// // //   };

// // //   const handleReport = async (providerId) => {
// // //     const reason = window.prompt("⚠️ Report Driver\nDescribe the issue:");
// // //     if (!reason) return;
// // //     try {
// // //       await axios.post(
// // //         `http://localhost:5000/api/bookings/report/${providerId}`,
// // //         { reason },
// // //         { headers: { Authorization: `Bearer ${user.token}` } }
// // //       );
// // //       alert("🚨 Complaint Submitted.");
// // //     } catch (err) {
// // //       alert("Failed to submit report.");
// // //     }
// // //   };

// // //   return (
// // //     <>
// // //       <Navbar />
// // //       <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen bg-gray-50 relative">
// // //         {/* --- TAB SWITCHER --- */}
// // //         <div className="flex justify-center mb-8">
// // //           <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 flex gap-1">
// // //             {[
// // //               { id: "planner", icon: Navigation, label: "Itinerary" },
// // //               { id: "transport", icon: Bus, label: "Transport" },
// // //               { id: "hotels", icon: Hotel, label: "Hotels" },
// // //             ].map((tab) => (
// // //               <button
// // //                 key={tab.id}
// // //                 onClick={() => setActiveTab(tab.id)}
// // //                 className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
// // //                   activeTab === tab.id
// // //                     ? "bg-gray-900 text-white shadow-lg"
// // //                     : "text-gray-500 hover:bg-gray-100"
// // //                 }`}
// // //               >
// // //                 <tab.icon size={18} /> {tab.label}
// // //               </button>
// // //             ))}
// // //           </div>
// // //         </div>

// // //         <div className="grid lg:grid-cols-12 gap-8">
// // //           {/* LEFT CONTENT COLUMN */}
// // //           <div className="lg:col-span-4 space-y-6">
// // //             {/* 1. PLANNER TAB */}
// // //             {activeTab === "planner" && (
// // //               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// // //                 <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
// // //                   <Compass className="text-orange-600" /> Plan Your Yatra
// // //                 </h2>
// // //                 <button
// // //                   onClick={handleGenerate}
// // //                   className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition flex justify-center items-center gap-2"
// // //                 >
// // //                   {loading ? (
// // //                     <Loader className="animate-spin" />
// // //                   ) : (
// // //                     "Show Optimized Route ✨"
// // //                   )}
// // //                 </button>
// // //                 {plan?.route && (
// // //                   <div className="mt-6 border-t border-gray-100 pt-6">
// // //                     <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">
// // //                       {plan.route.map((step, i) => (
// // //                         <div
// // //                           key={i}
// // //                           className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 transition"
// // //                         >
// // //                           <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200">
// // //                             {i + 1}
// // //                           </div>
// // //                           <div>
// // //                             <h4 className="font-bold text-gray-800">
// // //                               {step.temple.name}
// // //                             </h4>
// // //                             <p className="text-xs text-gray-500 mt-1">
// // //                               📍 {step.distance} km away
// // //                             </p>
// // //                           </div>
// // //                         </div>
// // //                       ))}
// // //                     </div>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             )}

// // //             {/* 2. TRANSPORT TAB */}
// // //             {activeTab === "transport" && (
// // //               <div className="space-y-6">
// // //                 {/* A. My Rides */}
// // //                 {myBookings.length > 0 && (
// // //                   <div className="bg-white p-6 rounded-3xl shadow-md border border-green-100 mb-6 relative overflow-hidden">
// // //                     <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
// // //                     <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
// // //                       <BadgeCheck size={18} /> Confirmed Bookings
// // //                     </h3>
// // //                     <div className="space-y-4">
// // //                       {myBookings
// // //                         .filter((b) => b.provider)
// // //                         .map((b) => (
// // //                           <div
// // //                             key={b._id}
// // //                             className="p-4 bg-green-50 rounded-2xl border border-green-100 hover:shadow-md transition"
// // //                           >
// // //                             <div className="flex justify-between items-start mb-2">
// // //                               <div>
// // //                                 <p className="font-bold text-gray-900 text-base">
// // //                                   {b.provider.name}
// // //                                 </p>
// // //                                 <span className="text-[10px] uppercase font-bold text-green-700 bg-white px-2 py-0.5 rounded border border-green-200">
// // //                                   {b.provider.serviceType}
// // //                                 </span>
// // //                               </div>
// // //                               <button
// // //                                 onClick={() =>
// // //                                   openReviewModal(
// // //                                     b.provider._id,
// // //                                     b.provider.name,
// // //                                     "satisfied"
// // //                                   )
// // //                                 }
// // //                                 className="text-[10px] font-bold bg-green-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-green-700 shadow-sm"
// // //                               >
// // //                                 <MessageSquare size={10} /> Rate
// // //                               </button>
// // //                             </div>
// // //                             <div className="flex justify-between items-center text-sm mt-3 pt-3 border-t border-green-200/50">
// // //                               <div className="flex items-center gap-2 text-gray-600 font-medium">
// // //                                 <Car size={16} className="text-gray-400" />{" "}
// // //                                 {b.provider.vehicleNumber}
// // //                               </div>
// // //                               <div className="flex items-center gap-2 text-green-700 font-bold bg-white px-3 py-1 rounded-lg shadow-sm">
// // //                                 <Phone size={14} /> {b.provider.phone}
// // //                               </div>
// // //                             </div>
// // //                           </div>
// // //                         ))}
// // //                     </div>
// // //                   </div>
// // //                 )}

// // //                 {/* B. Official Bus */}
// // //                 <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
// // //                   <div className="absolute -right-10 -top-10 bg-white/10 w-40 h-40 rounded-full blur-3xl"></div>
// // //                   <h2 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
// // //                     <Bus className="text-blue-200" /> Govt. Bus Schedules
// // //                   </h2>
// // //                   <div className="space-y-3 relative z-10">
// // //                     {govtBuses.map((bus) => (
// // //                       <div
// // //                         key={bus._id}
// // //                         className="bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-sm"
// // //                       >
// // //                         <div className="flex justify-between items-start">
// // //                           <div>
// // //                             <h3 className="font-bold text-lg flex items-center gap-2">
// // //                               <Ticket size={16} /> {bus.routeNumber}
// // //                             </h3>
// // //                             <p className="text-xs text-blue-100 mt-1">
// // //                               {bus.startPoint} ➝ {bus.endPoint}
// // //                             </p>
// // //                           </div>
// // //                           <div className="text-right">
// // //                             <span className="block font-bold text-xl">
// // //                               ₹{bus.ticketPrice}
// // //                             </span>
// // //                             <span className="text-xs text-blue-200">
// // //                               {bus.frequency}
// // //                             </span>
// // //                           </div>
// // //                         </div>
// // //                       </div>
// // //                     ))}
// // //                   </div>
// // //                 </div>

// // //                 {/* C. Private Drivers List */}
// // //                 <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// // //                   <h2 className="text-xl font-bold mb-4">Private Drivers</h2>
// // //                   <div className="space-y-6">
// // //                     {providers.map((p) => (
// // //                       <div
// // //                         key={p._id}
// // //                         className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition"
// // //                       >
// // //                         <div className="flex justify-between items-start mb-3">
// // //                           <div>
// // //                             <h3 className="font-bold text-lg flex items-center gap-2">
// // //                               {p.name}{" "}
// // //                               <BadgeCheck size={16} className="text-blue-500" />
// // //                             </h3>
// // //                             <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
// // //                               {p.serviceType}
// // //                             </span>
// // //                           </div>
// // //                           <div className="flex flex-col items-end gap-2">
// // //                             <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
// // //                               <button
// // //                                 onClick={() =>
// // //                                   openReviewModal(p._id, p.name, "satisfied")
// // //                                 }
// // //                                 className="text-green-700 px-2 py-1 rounded flex items-center gap-1 font-bold text-xs hover:bg-green-100"
// // //                               >
// // //                                 <ThumbsUp size={12} /> {p.likes}
// // //                               </button>
// // //                               <div className="w-[1px] h-4 bg-gray-300"></div>
// // //                               <button
// // //                                 onClick={() =>
// // //                                   openReviewModal(
// // //                                     p._id,
// // //                                     p.name,
// // //                                     "not_satisfied"
// // //                                   )
// // //                                 }
// // //                                 className="text-red-600 px-2 py-1 rounded flex items-center gap-1 font-bold text-xs hover:bg-red-100"
// // //                               >
// // //                                 <ThumbsDown size={12} /> {p.dislikes}
// // //                               </button>
// // //                             </div>
// // //                             <div className="flex gap-2">
// // //                               <button
// // //                                 onClick={() => handleReport(p._id)}
// // //                                 className="text-red-400 p-2 rounded-lg hover:bg-red-50 bg-red-50/50"
// // //                                 title="Report Issue"
// // //                               >
// // //                                 <Flag size={16} />
// // //                               </button>
// // //                               {/* ✨ UPDATED: CLICKING BOOK OPENS MODAL */}
// // //                               <button
// // //                                 onClick={() => openBookingModal(p)}
// // //                                 className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg hover:bg-gray-800 transition"
// // //                               >
// // //                                 Book
// // //                               </button>
// // //                             </div>
// // //                           </div>
// // //                         </div>

// // //                         {/* Routes Table */}
// // //                         <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
// // //                           <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-2">
// // //                             Available Routes
// // //                           </h4>
// // //                           {p.availableRoutes?.length > 0 ? (
// // //                             <div className="space-y-2">
// // //                               {p.availableRoutes.map((r, i) => (
// // //                                 <div
// // //                                   key={i}
// // //                                   className="flex justify-between text-sm items-center border-b border-gray-200 last:border-0 pb-1"
// // //                                 >
// // //                                   <span className="flex items-center gap-2 text-gray-700">
// // //                                     <MapPin
// // //                                       size={12}
// // //                                       className="text-orange-500"
// // //                                     />{" "}
// // //                                     {r.from} ➝ {r.to}
// // //                                   </span>
// // //                                   <span className="font-bold text-black bg-white px-2 py-0.5 rounded border shadow-sm">
// // //                                     ₹{r.price}
// // //                                   </span>
// // //                                 </div>
// // //                               ))}
// // //                             </div>
// // //                           ) : (
// // //                             <p className="text-xs text-gray-400 italic">
// // //                               Call for rates.
// // //                             </p>
// // //                           )}
// // //                         </div>

// // //                         {/* Contact Strip */}
// // //                         <div className="mt-3 flex items-center justify-between text-xs font-bold text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
// // //                           <span className="flex items-center gap-2">
// // //                             <Car size={14} className="text-gray-400" />{" "}
// // //                             {p.vehicleNumber || "Hidden"}
// // //                           </span>
// // //                           <span className="flex items-center gap-2">
// // //                             <Phone size={14} className="text-gray-400" />{" "}
// // //                             {p.phone || "Hidden"}
// // //                           </span>
// // //                         </div>
// // //                       </div>
// // //                     ))}
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {/* 3. HOTELS TAB */}
// // //             {activeTab === "hotels" && (
// // //               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// // //                 <div className="flex justify-between items-center mb-6">
// // //                   <h2 className="text-xl font-bold flex items-center gap-2">
// // //                     <Hotel className="text-purple-500" /> Top Stays
// // //                   </h2>
// // //                   <a
// // //                     href={`http://googleusercontent.com/maps.google.com/?q=Hotels+in+Vrindavan`}
// // //                     target="_blank"
// // //                     rel="noreferrer"
// // //                     className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline bg-blue-50 px-3 py-1 rounded-full"
// // //                   >
// // //                     View Map <ExternalLink size={12} />
// // //                   </a>
// // //                 </div>

// // //                 <div className="space-y-4">
// // //                   {[
// // //                     {
// // //                       name: "Hotel Yamnotri Dham",
// // //                       price: 880,
// // //                       rating: 4.2,
// // //                       address: "Near Prem Mandir",
// // //                     },
// // //                     {
// // //                       name: "Luxury Palace Vrindavan",
// // //                       price: 1259,
// // //                       rating: 4.8,
// // //                       address: "Raman Reti Road",
// // //                     },
// // //                     {
// // //                       name: "Krishna International",
// // //                       price: 1500,
// // //                       rating: 4.0,
// // //                       address: "Chhatikara Road",
// // //                     },
// // //                     {
// // //                       name: "Radha Residency",
// // //                       price: 2100,
// // //                       rating: 4.5,
// // //                       address: "Opposite Iskcon",
// // //                     },
// // //                   ].map((h, i) => (
// // //                     <div
// // //                       key={i}
// // //                       className="group rounded-2xl border border-gray-100 p-4 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
// // //                     >
// // //                       <div className="flex justify-between items-start">
// // //                         <div>
// // //                           <h3 className="font-bold text-gray-800 text-base">
// // //                             {h.name}
// // //                           </h3>
// // //                           <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
// // //                             <MapIcon size={10} /> {h.address}
// // //                           </p>
// // //                         </div>
// // //                         <div className="flex items-center gap-1 bg-yellow-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-700">
// // //                           <Star size={10} className="fill-yellow-700" />{" "}
// // //                           {h.rating}
// // //                         </div>
// // //                       </div>

// // //                       <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
// // //                         <span className="text-gray-900 font-bold text-lg">
// // //                           ₹{h.price}{" "}
// // //                           <span className="text-xs text-gray-400 font-normal">
// // //                             /night
// // //                           </span>
// // //                         </span>
// // //                         <a
// // //                           href={`https://www.google.com/travel/search?q=${h.name}`}
// // //                           target="_blank"
// // //                           rel="noreferrer"
// // //                           className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm transition"
// // //                         >
// // //                           Book Now
// // //                         </a>
// // //                       </div>
// // //                     </div>
// // //                   ))}
// // //                 </div>

// // //                 <div className="mt-6 pt-6 border-t border-gray-100">
// // //                   <a
// // //                     href={`https://www.booking.com/searchresults.html?ss=Vrindavan&latitude=${location.lat}&longitude=${location.lng}`}
// // //                     target="_blank"
// // //                     rel="noreferrer"
// // //                     className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition shadow-lg"
// // //                   >
// // //                     Search More Live Availability 🔍
// // //                   </a>
// // //                 </div>
// // //               </div>
// // //             )}
// // //           </div>

// // //           {/* RIGHT MAP COLUMN */}
// // //           <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
// // //             <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
// // //               <MapComponent userLocation={location} route={plan?.route} />
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* --- 1. REVIEW MODAL --- */}
// // //         {reviewModal.isOpen && (
// // //           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
// // //             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
// // //               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
// // //                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
// // //                   <Star className="text-yellow-400 fill-yellow-400" size={20} />{" "}
// // //                   Rate Driver
// // //                 </h3>
// // //                 <button
// // //                   onClick={() =>
// // //                     setReviewModal({ ...reviewModal, isOpen: false })
// // //                   }
// // //                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>
// // //               <div className="p-6">
// // //                 <p className="text-center text-gray-500 mb-6 text-sm">
// // //                   How was your experience with <br />
// // //                   <span className="font-bold text-gray-900 text-lg">
// // //                     {reviewModal.driverName}
// // //                   </span>
// // //                   ?
// // //                 </p>
// // //                 <div className="flex gap-3 justify-center mb-6">
// // //                   <button
// // //                     onClick={() =>
// // //                       setReviewModal({
// // //                         ...reviewModal,
// // //                         ratingType: "satisfied",
// // //                       })
// // //                     }
// // //                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
// // //                       reviewModal.ratingType === "satisfied"
// // //                         ? "border-green-500 bg-green-50 text-green-700 shadow-inner"
// // //                         : "border-gray-100 bg-white text-gray-400 hover:border-green-200 hover:bg-gray-50"
// // //                     }`}
// // //                   >
// // //                     <ThumbsUp
// // //                       size={28}
// // //                       className={
// // //                         reviewModal.ratingType === "satisfied"
// // //                           ? "fill-green-600"
// // //                           : ""
// // //                       }
// // //                     />
// // //                     Satisfied
// // //                   </button>
// // //                   <button
// // //                     onClick={() =>
// // //                       setReviewModal({
// // //                         ...reviewModal,
// // //                         ratingType: "not_satisfied",
// // //                       })
// // //                     }
// // //                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
// // //                       reviewModal.ratingType === "not_satisfied"
// // //                         ? "border-red-500 bg-red-50 text-red-700 shadow-inner"
// // //                         : "border-gray-100 bg-white text-gray-400 hover:border-red-200 hover:bg-gray-50"
// // //                     }`}
// // //                   >
// // //                     <ThumbsDown
// // //                       size={28}
// // //                       className={
// // //                         reviewModal.ratingType === "not_satisfied"
// // //                           ? "fill-red-600"
// // //                           : ""
// // //                       }
// // //                     />
// // //                     Not Satisfied
// // //                   </button>
// // //                 </div>
// // //                 <div className="mb-4">
// // //                   <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
// // //                     Add a comment (Optional)
// // //                   </label>
// // //                   <textarea
// // //                     className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm transition-all"
// // //                     rows="3"
// // //                     placeholder="Tell us about your experience..."
// // //                     value={reviewComment}
// // //                     onChange={(e) => setReviewComment(e.target.value)}
// // //                   />
// // //                 </div>
// // //                 <button
// // //                   onClick={handleSubmitReview}
// // //                   className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg flex justify-center items-center gap-2"
// // //                 >
// // //                   Submit Review
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* --- 2. BOOKING MODAL (NEW ✨) --- */}
// // //         {bookingModal.isOpen && (
// // //           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
// // //             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
// // //               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
// // //                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
// // //                   <Car className="text-orange-500" size={20} /> Confirm Booking
// // //                 </h3>
// // //                 <button
// // //                   onClick={() =>
// // //                     setBookingModal({ ...bookingModal, isOpen: false })
// // //                   }
// // //                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
// // //                 >
// // //                   <X size={18} />
// // //                 </button>
// // //               </div>

// // //               <div className="p-6 text-center">
// // //                 <p className="text-gray-500 text-sm mb-4">
// // //                   Booking ride with <br />
// // //                   <span className="font-bold text-gray-900 text-xl block mt-1">
// // //                     {bookingModal.providerName}
// // //                   </span>
// // //                 </p>

// // //                 <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
// // //                   <p className="text-xs font-bold text-orange-500 uppercase tracking-wide">
// // //                     Estimated Amount
// // //                   </p>
// // //                   <p className="text-3xl font-extrabold text-orange-700 mt-1">
// // //                     ₹{bookingModal.price}
// // //                   </p>
// // //                 </div>

// // //                 <div className="space-y-3">
// // //                   {/* OPTION 1: PAY NOW */}
// // //                   <button
// // //                     onClick={handleOnlinePayment}
// // //                     className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
// // //                   >
// // //                     <CreditCard size={20} />
// // //                     Pay Now & Book
// // //                   </button>

// // //                   {/* OPTION 2: PAY LATER */}
// // //                   <button
// // //                     onClick={handleCashBooking}
// // //                     className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-gray-900 text-white shadow-lg hover:bg-gray-800 transition"
// // //                   >
// // //                     <Wallet size={20} />
// // //                     Book & Pay Later
// // //                   </button>
// // //                 </div>

// // //                 <p className="text-[10px] text-gray-400 mt-4">
// // //                   * Cancellation fees may apply if cancelled last minute.
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default Planner;
// // import React, { useState, useEffect, useContext } from "react";
// // import axios from "axios";
// // import MapComponent from "../components/MapComponent";
// // import Navbar from "../components/Navbar";
// // import AuthContext from "../context/AuthContext";
// // import {
// //   Navigation,
// //   Bus,
// //   Hotel,
// //   Phone,
// //   Loader,
// //   Compass,
// //   Car,
// //   BadgeCheck,
// //   ExternalLink,
// //   MapPin,
// //   Ticket,
// //   ThumbsUp,
// //   ThumbsDown,
// //   Flag,
// //   MessageSquare,
// //   X,
// //   Star,
// //   Map as MapIcon,
// //   CreditCard,
// //   Wallet,
// // } from "lucide-react";

// // const Planner = () => {
// //   const { user } = useContext(AuthContext);
// //   const [activeTab, setActiveTab] = useState("planner");
// //   const [loading, setLoading] = useState(false);
// //   const [plan, setPlan] = useState(null);
// //   const [location, setLocation] = useState({ lat: 27.565, lng: 77.6593 });

// //   // Data States
// //   const [providers, setProviders] = useState([]);
// //   const [govtBuses, setGovtBuses] = useState([]);
// //   const [myBookings, setMyBookings] = useState([]);

// //   // --- MODAL STATES ---
// //   // 1. Review Modal
// //   const [reviewModal, setReviewModal] = useState({
// //     isOpen: false,
// //     driverId: null,
// //     driverName: "",
// //     ratingType: "satisfied",
// //   });
// //   const [reviewComment, setReviewComment] = useState("");

// //   // 2. Booking Modal (New ✨)
// //   const [bookingModal, setBookingModal] = useState({
// //     isOpen: false,
// //     providerId: null,
// //     providerName: "",
// //     price: 500, // Default base price or dynamic from provider
// //   });

// //   // GPS & Data Fetching
// //   useEffect(() => {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition((pos) => {
// //         setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
// //       });
// //     }
// //   }, []);

// //   useEffect(() => {
// //     if (activeTab === "transport") fetchTransportData();
// //   }, [activeTab, user.token]);

// //   const fetchTransportData = () => {
// //     const config = { headers: { Authorization: `Bearer ${user.token}` } };
// //     axios
// //       .get("http://localhost:5000/api/bookings/drivers", config)
// //       .then((res) => setProviders(res.data));
// //     axios
// //       .get("http://localhost:5000/api/bookings/my", config)
// //       .then((res) => setMyBookings(res.data));
// //     axios
// //       .get("http://localhost:5000/api/admin/public-bus")
// //       .then((res) => setGovtBuses(res.data));
// //   };

// //   const handleGenerate = async () => {
// //     setLoading(true);
// //     try {
// //       const res = await axios.post("http://localhost:5000/api/plan/generate", {
// //         userLat: location.lat,
// //         userLng: location.lng,
// //       });
// //       setPlan(res.data);
// //     } catch (err) {
// //       alert("Planning failed. Try again.");
// //     }
// //     setLoading(false);
// //   };

// //   // --- BOOKING LOGIC ---

// //   // 1. Open Booking Modal
// //   const openBookingModal = (provider) => {
// //     // ✨ LOGIC TO GET EXACT PRICE FROM PROVIDER'S ROUTES
// //     // If provider has routes, pick the first one's price. Otherwise use a default.
// //     let finalPrice = 500; // Default fallback

// //     if (provider.availableRoutes && provider.availableRoutes.length > 0) {
// //       finalPrice = provider.availableRoutes[0].price;
// //     } else if (provider.rate) {
// //       finalPrice = provider.rate;
// //     }

// //     setBookingModal({
// //       isOpen: true,
// //       providerId: provider._id,
// //       providerName: provider.name,
// //       price: finalPrice, // Shows the exact route cost
// //     });
// //   };

// //   // 2. Load Razorpay Script
// //   const loadRazorpay = () => {
// //     return new Promise((resolve) => {
// //       const script = document.createElement("script");
// //       script.src = "https://checkout.razorpay.com/v1/checkout.js";
// //       script.onload = () => resolve(true);
// //       script.onerror = () => resolve(false);
// //       document.body.appendChild(script);
// //     });
// //   };

// //   // 3. Handle Online Payment (REAL RAZORPAY MODE)
// //   const handleOnlinePayment = async () => {
// //     const isLoaded = await loadRazorpay();
// //     if (!isLoaded) {
// //       alert("Razorpay SDK failed to load. Check internet.");
// //       return;
// //     }

// //     // Close modal to show background process
// //     setBookingModal({ ...bookingModal, isOpen: false });
// //     setLoading(true);

// //     try {
// //       // A. Create Order
// //       const { data: order } = await axios.post(
// //         "http://localhost:5000/api/payment/create-order",
// //         { amount: bookingModal.price },
// //         { headers: { Authorization: `Bearer ${user.token}` } }
// //       );

// //       // B. Open Options
// //       const options = {
// //         key: "YOUR_RAZORPAY_TEST_KEY_HERE", // ⚠️ Replace with your actual Key ID
// //         amount: order.amount,
// //         currency: order.currency,
// //         name: "Braj Darshan",
// //         description: `Booking with ${bookingModal.providerName}`,
// //         order_id: order.id,

// //         handler: async function (response) {
// //           try {
// //             // C. Verify & Book
// //             await axios.post(
// //               "http://localhost:5000/api/payment/verify",
// //               {
// //                 razorpay_order_id: response.razorpay_order_id,
// //                 razorpay_payment_id: response.razorpay_payment_id,
// //                 razorpay_signature: response.razorpay_signature,
// //               },
// //               { headers: { Authorization: `Bearer ${user.token}` } }
// //             );

// //             // D. Create Booking Record (Paid)
// //             await finalizeBooking("paid", response.razorpay_payment_id);
// //           } catch (error) {
// //             alert("Payment Verification Failed");
// //             setLoading(false);
// //           }
// //         },
// //         prefill: {
// //           name: user.name,
// //           email: user.email,
// //         },
// //         theme: { color: "#ea580c" },
// //       };

// //       const rzp = new window.Razorpay(options);
// //       rzp.open();

// //       // Handle User Closing Popup
// //       rzp.on("payment.failed", function (response) {
// //         setLoading(false);
// //         alert("Payment Cancelled");
// //       });
// //     } catch (err) {
// //       setLoading(false);
// //       alert("Payment initiation failed.");
// //     }
// //   };

// //   // 4. Handle Cash Booking (Pay Later)
// //   const handleCashBooking = async () => {
// //     await finalizeBooking("pending", null);
// //   };

// //   // 5. Common Booking API Call
// //   const finalizeBooking = async (paymentStatus, paymentId) => {
// //     try {
// //       await axios.post(
// //         "http://localhost:5000/api/bookings",
// //         {
// //           providerId: bookingModal.providerId,
// //           amount: bookingModal.price,
// //           isPaid: paymentStatus === "paid",
// //           paymentId: paymentId,
// //           source: "Current Location",
// //           destination: "Vrindavan Tour",
// //           date: new Date().toISOString(),
// //         },
// //         { headers: { Authorization: `Bearer ${user.token}` } }
// //       );

// //       alert(
// //         paymentStatus === "paid"
// //           ? "✅ Payment Successful! Booking Confirmed."
// //           : "✅ Booking Confirmed! Pay driver later."
// //       );
// //       setBookingModal({ ...bookingModal, isOpen: false });
// //       setLoading(false);
// //       fetchTransportData();
// //     } catch (err) {
// //       alert("Booking failed.");
// //       setLoading(false);
// //     }
// //   };

// //   // --- REVIEW LOGIC ---
// //   const openReviewModal = (driverId, driverName, type = "satisfied") => {
// //     setReviewModal({ isOpen: true, driverId, driverName, ratingType: type });
// //     setReviewComment("");
// //   };

// //   const handleSubmitReview = async () => {
// //     if (!reviewModal.driverId) return;
// //     try {
// //       await axios.post(
// //         `http://localhost:5000/api/bookings/rate/${reviewModal.driverId}`,
// //         { satisfaction: reviewModal.ratingType, comment: reviewComment },
// //         { headers: { Authorization: `Bearer ${user.token}` } }
// //       );
// //       setReviewModal({ ...reviewModal, isOpen: false });
// //       fetchTransportData();
// //       alert("✅ Review Submitted Successfully!");
// //     } catch (err) {
// //       alert("Failed to submit review.");
// //     }
// //   };

// //   const handleReport = async (providerId) => {
// //     const reason = window.prompt("⚠️ Report Driver\nDescribe the issue:");
// //     if (!reason) return;
// //     try {
// //       await axios.post(
// //         `http://localhost:5000/api/bookings/report/${providerId}`,
// //         { reason },
// //         { headers: { Authorization: `Bearer ${user.token}` } }
// //       );
// //       alert("🚨 Complaint Submitted.");
// //     } catch (err) {
// //       alert("Failed to submit report.");
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar />
// //       <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto min-h-screen bg-gray-50 relative">
// //         {/* --- TAB SWITCHER --- */}
// //         <div className="flex justify-center mb-8">
// //           <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 flex gap-1">
// //             {[
// //               { id: "planner", icon: Navigation, label: "Itinerary" },
// //               { id: "transport", icon: Bus, label: "Transport" },
// //               { id: "hotels", icon: Hotel, label: "Hotels" },
// //             ].map((tab) => (
// //               <button
// //                 key={tab.id}
// //                 onClick={() => setActiveTab(tab.id)}
// //                 className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
// //                   activeTab === tab.id
// //                     ? "bg-gray-900 text-white shadow-lg"
// //                     : "text-gray-500 hover:bg-gray-100"
// //                 }`}
// //               >
// //                 <tab.icon size={18} /> {tab.label}
// //               </button>
// //             ))}
// //           </div>
// //         </div>

// //         <div className="grid lg:grid-cols-12 gap-8">
// //           {/* LEFT CONTENT COLUMN */}
// //           <div className="lg:col-span-4 space-y-6">
// //             {/* 1. PLANNER TAB */}
// //             {activeTab === "planner" && (
// //               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// //                 <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
// //                   <Compass className="text-orange-600" /> Plan Your Yatra
// //                 </h2>
// //                 <button
// //                   onClick={handleGenerate}
// //                   className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition flex justify-center items-center gap-2"
// //                 >
// //                   {loading ? (
// //                     <Loader className="animate-spin" />
// //                   ) : (
// //                     "Show Optimized Route ✨"
// //                   )}
// //                 </button>
// //                 {plan?.route && (
// //                   <div className="mt-6 border-t border-gray-100 pt-6">
// //                     <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar">
// //                       {plan.route.map((step, i) => (
// //                         <div
// //                           key={i}
// //                           className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 transition"
// //                         >
// //                           <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200">
// //                             {i + 1}
// //                           </div>
// //                           <div>
// //                             <h4 className="font-bold text-gray-800">
// //                               {step.temple.name}
// //                             </h4>
// //                             <p className="text-xs text-gray-500 mt-1">
// //                               📍 {step.distance} km away
// //                             </p>
// //                           </div>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   </div>
// //                 )}
// //               </div>
// //             )}

// //             {/* 2. TRANSPORT TAB */}
// //             {activeTab === "transport" && (
// //               <div className="space-y-6">
// //                 {/* A. My Rides */}
// //                 {myBookings.length > 0 && (
// //                   <div className="bg-white p-6 rounded-3xl shadow-md border border-green-100 mb-6 relative overflow-hidden">
// //                     <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
// //                     <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
// //                       <BadgeCheck size={18} /> Confirmed Bookings
// //                     </h3>
// //                     <div className="space-y-4">
// //                       {myBookings
// //                         .filter((b) => b.provider)
// //                         .map((b) => (
// //                           <div
// //                             key={b._id}
// //                             className="p-4 bg-green-50 rounded-2xl border border-green-100 hover:shadow-md transition"
// //                           >
// //                             <div className="flex justify-between items-start mb-2">
// //                               <div>
// //                                 <p className="font-bold text-gray-900 text-base">
// //                                   {b.provider.name}
// //                                 </p>
// //                                 <span className="text-[10px] uppercase font-bold text-green-700 bg-white px-2 py-0.5 rounded border border-green-200">
// //                                   {b.provider.serviceType}
// //                                 </span>
// //                               </div>
// //                               <button
// //                                 onClick={() =>
// //                                   openReviewModal(
// //                                     b.provider._id,
// //                                     b.provider.name,
// //                                     "satisfied"
// //                                   )
// //                                 }
// //                                 className="text-[10px] font-bold bg-green-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-green-700 shadow-sm"
// //                               >
// //                                 <MessageSquare size={10} /> Rate
// //                               </button>
// //                             </div>
// //                             <div className="flex justify-between items-center text-sm mt-3 pt-3 border-t border-green-200/50">
// //                               <div className="flex items-center gap-2 text-gray-600 font-medium">
// //                                 <Car size={16} className="text-gray-400" />{" "}
// //                                 {b.provider.vehicleNumber}
// //                               </div>
// //                               <div className="flex items-center gap-2 text-green-700 font-bold bg-white px-3 py-1 rounded-lg shadow-sm">
// //                                 <Phone size={14} /> {b.provider.phone}
// //                               </div>
// //                             </div>
// //                           </div>
// //                         ))}
// //                     </div>
// //                   </div>
// //                 )}

// //                 {/* B. Official Bus */}
// //                 <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
// //                   <div className="absolute -right-10 -top-10 bg-white/10 w-40 h-40 rounded-full blur-3xl"></div>
// //                   <h2 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
// //                     <Bus className="text-blue-200" /> Govt. Bus Schedules
// //                   </h2>
// //                   <div className="space-y-3 relative z-10">
// //                     {govtBuses.map((bus) => (
// //                       <div
// //                         key={bus._id}
// //                         className="bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-sm"
// //                       >
// //                         <div className="flex justify-between items-start">
// //                           <div>
// //                             <h3 className="font-bold text-lg flex items-center gap-2">
// //                               <Ticket size={16} /> {bus.routeNumber}
// //                             </h3>
// //                             <p className="text-xs text-blue-100 mt-1">
// //                               {bus.startPoint} ➝ {bus.endPoint}
// //                             </p>
// //                           </div>
// //                           <div className="text-right">
// //                             <span className="block font-bold text-xl">
// //                               ₹{bus.ticketPrice}
// //                             </span>
// //                             <span className="text-xs text-blue-200">
// //                               {bus.frequency}
// //                             </span>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>

// //                 {/* C. Private Drivers List */}
// //                 <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// //                   <h2 className="text-xl font-bold mb-4">Private Drivers</h2>
// //                   <div className="space-y-6">
// //                     {providers.map((p) => (
// //                       <div
// //                         key={p._id}
// //                         className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition"
// //                       >
// //                         <div className="flex justify-between items-start mb-3">
// //                           <div>
// //                             <h3 className="font-bold text-lg flex items-center gap-2">
// //                               {p.name}{" "}
// //                               <BadgeCheck size={16} className="text-blue-500" />
// //                             </h3>
// //                             <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
// //                               {p.serviceType}
// //                             </span>
// //                           </div>
// //                           <div className="flex flex-col items-end gap-2">
// //                             <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
// //                               <button
// //                                 onClick={() =>
// //                                   openReviewModal(p._id, p.name, "satisfied")
// //                                 }
// //                                 className="text-green-700 px-2 py-1 rounded flex items-center gap-1 font-bold text-xs hover:bg-green-100"
// //                               >
// //                                 <ThumbsUp size={12} /> {p.likes}
// //                               </button>
// //                               <div className="w-[1px] h-4 bg-gray-300"></div>
// //                               <button
// //                                 onClick={() =>
// //                                   openReviewModal(
// //                                     p._id,
// //                                     p.name,
// //                                     "not_satisfied"
// //                                   )
// //                                 }
// //                                 className="text-red-600 px-2 py-1 rounded flex items-center gap-1 font-bold text-xs hover:bg-red-100"
// //                               >
// //                                 <ThumbsDown size={12} /> {p.dislikes}
// //                               </button>
// //                             </div>
// //                             <div className="flex gap-2">
// //                               <button
// //                                 onClick={() => handleReport(p._id)}
// //                                 className="text-red-400 p-2 rounded-lg hover:bg-red-50 bg-red-50/50"
// //                                 title="Report Issue"
// //                               >
// //                                 <Flag size={16} />
// //                               </button>
// //                               {/* ✨ UPDATED: CLICKING BOOK OPENS MODAL */}
// //                               <button
// //                                 onClick={() => openBookingModal(p)}
// //                                 className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg hover:bg-gray-800 transition"
// //                               >
// //                                 Book
// //                               </button>
// //                             </div>
// //                           </div>
// //                         </div>

// //                         {/* Routes Table */}
// //                         <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
// //                           <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-2">
// //                             Available Routes
// //                           </h4>
// //                           {p.availableRoutes?.length > 0 ? (
// //                             <div className="space-y-2">
// //                               {p.availableRoutes.map((r, i) => (
// //                                 <div
// //                                   key={i}
// //                                   className="flex justify-between text-sm items-center border-b border-gray-200 last:border-0 pb-1"
// //                                 >
// //                                   <span className="flex items-center gap-2 text-gray-700">
// //                                     <MapPin
// //                                       size={12}
// //                                       className="text-orange-500"
// //                                     />{" "}
// //                                     {r.from} ➝ {r.to}
// //                                   </span>
// //                                   <span className="font-bold text-black bg-white px-2 py-0.5 rounded border shadow-sm">
// //                                     ₹{r.price}
// //                                   </span>
// //                                 </div>
// //                               ))}
// //                             </div>
// //                           ) : (
// //                             <p className="text-xs text-gray-400 italic">
// //                               Call for rates.
// //                             </p>
// //                           )}
// //                         </div>

// //                         {/* Contact Strip */}
// //                         <div className="mt-3 flex items-center justify-between text-xs font-bold text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
// //                           <span className="flex items-center gap-2">
// //                             <Car size={14} className="text-gray-400" />{" "}
// //                             {p.vehicleNumber || "Hidden"}
// //                           </span>
// //                           <span className="flex items-center gap-2">
// //                             <Phone size={14} className="text-gray-400" />{" "}
// //                             {p.phone || "Hidden"}
// //                           </span>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             )}

// //             {/* 3. HOTELS TAB */}
// //             {activeTab === "hotels" && (
// //               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
// //                 <div className="flex justify-between items-center mb-6">
// //                   <h2 className="text-xl font-bold flex items-center gap-2">
// //                     <Hotel className="text-purple-500" /> Top Stays
// //                   </h2>
// //                   <a
// //                     href={`http://googleusercontent.com/maps.google.com/?q=Hotels+in+Vrindavan`}
// //                     target="_blank"
// //                     rel="noreferrer"
// //                     className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline bg-blue-50 px-3 py-1 rounded-full"
// //                   >
// //                     View Map <ExternalLink size={12} />
// //                   </a>
// //                 </div>

// //                 <div className="space-y-4">
// //                   {[
// //                     {
// //                       name: "Hotel Yamnotri Dham",
// //                       price: 880,
// //                       rating: 4.2,
// //                       address: "Near Prem Mandir",
// //                     },
// //                     {
// //                       name: "Luxury Palace Vrindavan",
// //                       price: 1259,
// //                       rating: 4.8,
// //                       address: "Raman Reti Road",
// //                     },
// //                     {
// //                       name: "Krishna International",
// //                       price: 1500,
// //                       rating: 4.0,
// //                       address: "Chhatikara Road",
// //                     },
// //                     {
// //                       name: "Radha Residency",
// //                       price: 2100,
// //                       rating: 4.5,
// //                       address: "Opposite Iskcon",
// //                     },
// //                   ].map((h, i) => (
// //                     <div
// //                       key={i}
// //                       className="group rounded-2xl border border-gray-100 p-4 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
// //                     >
// //                       <div className="flex justify-between items-start">
// //                         <div>
// //                           <h3 className="font-bold text-gray-800 text-base">
// //                             {h.name}
// //                           </h3>
// //                           <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
// //                             <MapIcon size={10} /> {h.address}
// //                           </p>
// //                         </div>
// //                         <div className="flex items-center gap-1 bg-yellow-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-700">
// //                           <Star size={10} className="fill-yellow-700" />{" "}
// //                           {h.rating}
// //                         </div>
// //                       </div>

// //                       <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
// //                         <span className="text-gray-900 font-bold text-lg">
// //                           ₹{h.price}{" "}
// //                           <span className="text-xs text-gray-400 font-normal">
// //                             /night
// //                           </span>
// //                         </span>
// //                         <a
// //                           href={`https://www.google.com/travel/search?q=${h.name}`}
// //                           target="_blank"
// //                           rel="noreferrer"
// //                           className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm transition"
// //                         >
// //                           Book Now
// //                         </a>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>

// //                 <div className="mt-6 pt-6 border-t border-gray-100">
// //                   <a
// //                     href={`https://www.booking.com/searchresults.html?ss=Vrindavan&latitude=${location.lat}&longitude=${location.lng}`}
// //                     target="_blank"
// //                     rel="noreferrer"
// //                     className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition shadow-lg"
// //                   >
// //                     Search More Live Availability 🔍
// //                   </a>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* RIGHT MAP COLUMN */}
// //           <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
// //             <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
// //               <MapComponent userLocation={location} route={plan?.route} />
// //             </div>
// //           </div>
// //         </div>

// //         {/* --- 1. REVIEW MODAL --- */}
// //         {reviewModal.isOpen && (
// //           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
// //             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
// //               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
// //                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
// //                   <Star className="text-yellow-400 fill-yellow-400" size={20} />{" "}
// //                   Rate Driver
// //                 </h3>
// //                 <button
// //                   onClick={() =>
// //                     setReviewModal({ ...reviewModal, isOpen: false })
// //                   }
// //                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>
// //               <div className="p-6">
// //                 <p className="text-center text-gray-500 mb-6 text-sm">
// //                   How was your experience with <br />
// //                   <span className="font-bold text-gray-900 text-lg">
// //                     {reviewModal.driverName}
// //                   </span>
// //                   ?
// //                 </p>
// //                 <div className="flex gap-3 justify-center mb-6">
// //                   <button
// //                     onClick={() =>
// //                       setReviewModal({
// //                         ...reviewModal,
// //                         ratingType: "satisfied",
// //                       })
// //                     }
// //                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
// //                       reviewModal.ratingType === "satisfied"
// //                         ? "border-green-500 bg-green-50 text-green-700 shadow-inner"
// //                         : "border-gray-100 bg-white text-gray-400 hover:border-green-200 hover:bg-gray-50"
// //                     }`}
// //                   >
// //                     <ThumbsUp
// //                       size={28}
// //                       className={
// //                         reviewModal.ratingType === "satisfied"
// //                           ? "fill-green-600"
// //                           : ""
// //                       }
// //                     />
// //                     Satisfied
// //                   </button>
// //                   <button
// //                     onClick={() =>
// //                       setReviewModal({
// //                         ...reviewModal,
// //                         ratingType: "not_satisfied",
// //                       })
// //                     }
// //                     className={`flex-1 py-4 rounded-xl font-bold flex flex-col items-center gap-2 transition-all border-2 ${
// //                       reviewModal.ratingType === "not_satisfied"
// //                         ? "border-red-500 bg-red-50 text-red-700 shadow-inner"
// //                         : "border-gray-100 bg-white text-gray-400 hover:border-red-200 hover:bg-gray-50"
// //                     }`}
// //                   >
// //                     <ThumbsDown
// //                       size={28}
// //                       className={
// //                         reviewModal.ratingType === "not_satisfied"
// //                           ? "fill-red-600"
// //                           : ""
// //                       }
// //                     />
// //                     Not Satisfied
// //                   </button>
// //                 </div>
// //                 <div className="mb-4">
// //                   <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
// //                     Add a comment (Optional)
// //                   </label>
// //                   <textarea
// //                     className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-sm transition-all"
// //                     rows="3"
// //                     placeholder="Tell us about your experience..."
// //                     value={reviewComment}
// //                     onChange={(e) => setReviewComment(e.target.value)}
// //                   />
// //                 </div>
// //                 <button
// //                   onClick={handleSubmitReview}
// //                   className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg flex justify-center items-center gap-2"
// //                 >
// //                   Submit Review
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {/* --- 2. BOOKING MODAL (NEW ✨) --- */}
// //         {bookingModal.isOpen && (
// //           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
// //             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all scale-100 border border-gray-100">
// //               <div className="bg-gray-50 p-5 border-b border-gray-100 flex justify-between items-center">
// //                 <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
// //                   <Car className="text-orange-500" size={20} /> Confirm Booking
// //                 </h3>
// //                 <button
// //                   onClick={() =>
// //                     setBookingModal({ ...bookingModal, isOpen: false })
// //                   }
// //                   className="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1"
// //                 >
// //                   <X size={18} />
// //                 </button>
// //               </div>

// //               <div className="p-6 text-center">
// //                 <p className="text-gray-500 text-sm mb-4">
// //                   Booking ride with <br />
// //                   <span className="font-bold text-gray-900 text-xl block mt-1">
// //                     {bookingModal.providerName}
// //                   </span>
// //                 </p>

// //                 <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
// //                   <p className="text-xs font-bold text-orange-500 uppercase tracking-wide">
// //                     Estimated Amount
// //                   </p>
// //                   <p className="text-3xl font-extrabold text-orange-700 mt-1">
// //                     ₹{bookingModal.price}
// //                   </p>
// //                 </div>

// //                 <div className="space-y-3">
// //                   {/* OPTION 1: PAY NOW */}
// //                   <button
// //                     onClick={handleOnlinePayment}
// //                     className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
// //                   >
// //                     <CreditCard size={20} />
// //                     Pay Now & Book
// //                   </button>

// //                   {/* OPTION 2: PAY LATER */}
// //                   <button
// //                     onClick={handleCashBooking}
// //                     className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-gray-900 text-white shadow-lg hover:bg-gray-800 transition"
// //                   >
// //                     <Wallet size={20} />
// //                     Book & Pay Later
// //                   </button>
// //                 </div>

// //                 <p className="text-[10px] text-gray-400 mt-4">
// //                   * Cancellation fees may apply if cancelled last minute.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </>
// //   );
// // };

// // export default Planner;
// import React, { useState, useEffect, useContext, useRef } from "react";
// import axios from "axios";
// import MapComponent from "../components/MapComponent";
// import Navbar from "../components/Navbar";
// import AuthContext from "../context/AuthContext";
// import {
//   Navigation,
//   Bus,
//   Hotel,
//   Phone,
//   Loader,
//   Compass,
//   Car,
//   BadgeCheck,
//   ExternalLink,
//   MapPin,
//   Ticket,
//   ThumbsUp,
//   ThumbsDown,
//   Flag,
//   MessageSquare,
//   X,
//   Star,
//   Map as MapIcon,
//   CheckCircle,
//   User,
//   Bot, // Icon for AI
//   Send, // Icon for Chat
//   Languages, // Icon for Guide Languages
// } from "lucide-react";

// const Planner = () => {
//   const { user } = useContext(AuthContext);
//   const [activeTab, setActiveTab] = useState("planner");
//   const [loading, setLoading] = useState(false);
//   const [plan, setPlan] = useState(null);
//   const [location, setLocation] = useState({ lat: 27.565, lng: 77.6593 });

//   // Data States
//   const [providers, setProviders] = useState([]);
//   const [govtBuses, setGovtBuses] = useState([]);
//   const [myBookings, setMyBookings] = useState([]);

//   // --- GUIDE TAB STATES ---
//   const [guideMode, setGuideMode] = useState("ai"); // 'ai' or 'human'
//   const [chatInput, setChatInput] = useState("");
//   const [chatHistory, setChatHistory] = useState([
//     {
//       type: "ai",
//       text: "Radhe Radhe! 🙏 I am your AI Braj Guide. Ask me about temple timings, history, or where to find the best Lassi!",
//     },
//   ]);
//   const chatEndRef = useRef(null);

//   // Mock Human Guides (Replace with API fetch later)
//   const humanGuides = [
//     {
//       _id: "g1",
//       name: "Pandit Ravi Shastri",
//       price: 1100,
//       languages: "Hindi, Sanskrit",
//       rating: 4.9,
//       experience: "15 Years",
//       image: "👨‍🏫",
//     },
//     {
//       _id: "g2",
//       name: "Mohan Guide Services",
//       price: 800,
//       languages: "Hindi, English",
//       rating: 4.5,
//       experience: "8 Years",
//       image: "🤵",
//     },
//     {
//       _id: "g3",
//       name: "Braj Yatra Group",
//       price: 1500,
//       languages: "English, French, Hindi",
//       rating: 4.8,
//       experience: "10 Years",
//       image: "🚩",
//     },
//   ];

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
//   }, [chatHistory]);

//   // GPS & Data Fetching
//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition((pos) => {
//         setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
//       });
//     }
//   }, []);

//   useEffect(() => {
//     if (activeTab === "transport") fetchTransportData();
//   }, [activeTab, user.token]);

//   const fetchTransportData = () => {
//     const config = { headers: { Authorization: `Bearer ${user.token}` } };
//     axios
//       .get("http://localhost:5000/api/bookings/drivers", config)
//       .then((res) => setProviders(res.data));
//     axios
//       .get("http://localhost:5000/api/bookings/my", config)
//       .then((res) => setMyBookings(res.data));
//     axios
//       .get("http://localhost:5000/api/admin/public-bus")
//       .then((res) => setGovtBuses(res.data));
//   };

//   const handleGenerate = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.post("http://localhost:5000/api/plan/generate", {
//         userLat: location.lat,
//         userLng: location.lng,
//       });
//       setPlan(res.data);
//     } catch (err) {
//       alert("Planning failed. Try again.");
//     }
//     setLoading(false);
//   };

//   // --- AI CHAT LOGIC ---
//   const handleSendMessage = async () => {
//     if (!chatInput.trim()) return;

//     // 1. Add User Message
//     const newHistory = [...chatHistory, { type: "user", text: chatInput }];
//     setChatHistory(newHistory);
//     const userQ = chatInput.toLowerCase();
//     setChatInput("");

//     // 2. Simulate AI Thinking
//     setTimeout(() => {
//       let reply =
//         "I am still learning about that. Please ask about Temples or Food.";

//       // Simple Keyword Matching Logic (The Brain 🧠)
//       if (userQ.includes("hi") || userQ.includes("hello"))
//         reply = "Radhe Radhe! How can I help you today?";
//       else if (userQ.includes("prem mandir"))
//         reply =
//           "Prem Mandir is dedicated to Radha Krishna and Sita Ram. It looks stunning at night due to the lighting! Timings: 5:30 AM – 12:00 PM and 4:30 PM – 8:30 PM.";
//       else if (userQ.includes("banke bihari"))
//         reply =
//           "The Banke Bihari Temple is the holiest in Vrindavan. Be prepared for a crowd! Timings vary by season, usually open until 12 PM and then 5:30 PM onwards.";
//       else if (
//         userQ.includes("food") ||
//         userQ.includes("eat") ||
//         userQ.includes("lassi")
//       )
//         reply =
//           "You must try the Pedas of Mathura and the Lassi near Banke Bihari temple. Chotiwala is also a good restaurant.";
//       else if (userQ.includes("time") || userQ.includes("open"))
//         reply =
//           "Most temples in Braj close between 12:00 PM and 4:00 PM for the Lord's rest (Raj Bhog). Plan your trip accordingly!";
//       else if (userQ.includes("guide"))
//         reply =
//           "I can give you information, but if you want a human guide to walk with you, please switch to the 'Human Guide' tab above!";

//       setChatHistory([...newHistory, { type: "ai", text: reply }]);
//     }, 1000);
//   };

//   // --- BOOKING LOGIC ---
//   const openBookingModal = (provider) => {
//     let finalPrice = provider.price || 500; // Use provider price or default

//     // Check if it's a driver with routes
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
//         "http://localhost:5000/api/bookings",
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
//       if (activeTab === "transport") fetchTransportData();
//     } catch (err) {
//       // For Human Guides (since they are mock data), we just show success
//       if (activeTab === "guide") {
//         alert("✅ Guide Request Sent! They will call you shortly.");
//       } else {
//         alert("Booking failed. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- REVIEW & REPORT LOGIC ---
//   const openReviewModal = (driverId, driverName, type = "satisfied") => {
//     setReviewModal({ isOpen: true, driverId, driverName, ratingType: type });
//     setReviewComment("");
//   };

//   const handleSubmitReview = async () => {
//     if (!reviewModal.driverId) return;
//     try {
//       await axios.post(
//         `http://localhost:5000/api/bookings/rate/${reviewModal.driverId}`,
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
//     const reason = window.prompt("⚠️ Report Issue\nDescribe the problem:");
//     if (!reason) return;
//     try {
//       await axios.post(
//         `http://localhost:5000/api/bookings/report/${providerId}`,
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
//               { id: "guide", icon: User, label: "Guide" }, // ✨ NEW TAB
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
//                           className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 transition"
//                         >
//                           <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200">
//                             {i + 1}
//                           </div>
//                           <div>
//                             <h4 className="font-bold text-gray-800">
//                               {step.temple.name}
//                             </h4>
//                             <p className="text-xs text-gray-500 mt-1">
//                               📍 {step.distance} km away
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
//                 {/* My Rides Section ... (Same as before) */}
//                 {myBookings.length > 0 && (
//                   <div className="bg-white p-6 rounded-3xl shadow-md border border-green-100 mb-6 relative overflow-hidden">
//                     <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
//                       <BadgeCheck size={18} /> Confirmed Bookings
//                     </h3>
//                     {myBookings
//                       .filter((b) => b.provider)
//                       .map((b) => (
//                         <div
//                           key={b._id}
//                           className="p-4 bg-green-50 rounded-2xl border border-green-100 mb-2"
//                         >
//                           <p className="font-bold">{b.provider.name}</p>
//                           <p className="text-xs">{b.provider.vehicleNumber}</p>
//                         </div>
//                       ))}
//                   </div>
//                 )}

//                 <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
//                   <h2 className="text-xl font-bold mb-4">Private Drivers</h2>
//                   <div className="space-y-6">
//                     {providers.map((p) => (
//                       <div
//                         key={p._id}
//                         className="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm"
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
//                           <button
//                             onClick={() => openBookingModal(p)}
//                             className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg"
//                           >
//                             Book
//                           </button>
//                         </div>
//                         {/* ... route details ... */}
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
//                 </div>
//                 {/* Hotel List ... (Same as before) */}
//                 <div className="space-y-4">
//                   <div className="p-4 border rounded-2xl">
//                     <h3 className="font-bold">Hotel Yamnotri Dham</h3>
//                     <p>₹880 / night</p>
//                   </div>
//                   <div className="p-4 border rounded-2xl">
//                     <h3 className="font-bold">Radha Residency</h3>
//                     <p>₹2100 / night</p>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* 4. ✨ NEW GUIDE TAB ✨ */}
//             {activeTab === "guide" && (
//               <div className="space-y-4">
//                 {/* TOGGLE SWITCH */}
//                 <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
//                   <button
//                     onClick={() => setGuideMode("ai")}
//                     className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//                       guideMode === "ai"
//                         ? "bg-orange-100 text-orange-700"
//                         : "text-gray-500"
//                     }`}
//                   >
//                     <Bot size={16} /> AI Guide
//                   </button>
//                   <button
//                     onClick={() => setGuideMode("human")}
//                     className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//                       guideMode === "human"
//                         ? "bg-orange-100 text-orange-700"
//                         : "text-gray-500"
//                     }`}
//                   >
//                     <User size={16} /> Human Guide
//                   </button>
//                 </div>

//                 {/* MODE A: AI CHAT */}
//                 {guideMode === "ai" && (
//                   <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 h-[500px] flex flex-col">
//                     <div className="flex-1 overflow-y-auto space-y-3 p-2 custom-scrollbar">
//                       {chatHistory.map((msg, i) => (
//                         <div
//                           key={i}
//                           className={`flex ${
//                             msg.type === "user"
//                               ? "justify-end"
//                               : "justify-start"
//                           }`}
//                         >
//                           <div
//                             className={`max-w-[80%] p-3 rounded-2xl text-sm ${
//                               msg.type === "user"
//                                 ? "bg-black text-white rounded-tr-none"
//                                 : "bg-orange-50 text-gray-800 rounded-tl-none border border-orange-100"
//                             }`}
//                           >
//                             {msg.text}
//                           </div>
//                         </div>
//                       ))}
//                       <div ref={chatEndRef} />
//                     </div>
//                     <div className="mt-4 flex gap-2 border-t pt-4">
//                       <input
//                         type="text"
//                         className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
//                         placeholder="Ask about Braj..."
//                         value={chatInput}
//                         onChange={(e) => setChatInput(e.target.value)}
//                         onKeyPress={(e) =>
//                           e.key === "Enter" && handleSendMessage()
//                         }
//                       />
//                       <button
//                         onClick={handleSendMessage}
//                         className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition"
//                       >
//                         <Send size={18} />
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {/* MODE B: HUMAN GUIDES LIST */}
//                 {guideMode === "human" && (
//                   <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
//                     <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                       <User className="text-orange-600" /> Book a Local Guide
//                     </h2>
//                     <div className="space-y-4">
//                       {humanGuides.map((guide) => (
//                         <div
//                           key={guide._id}
//                           className="p-4 border border-gray-200 rounded-2xl hover:shadow-md transition"
//                         >
//                           <div className="flex justify-between items-start">
//                             <div className="flex gap-3">
//                               <div className="text-3xl bg-gray-50 w-12 h-12 flex items-center justify-center rounded-full">
//                                 {guide.image}
//                               </div>
//                               <div>
//                                 <h3 className="font-bold text-gray-800">
//                                   {guide.name}
//                                 </h3>
//                                 <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
//                                   <Languages size={12} /> {guide.languages}
//                                 </div>
//                                 <div className="flex items-center gap-1 text-xs text-orange-600 font-bold mt-1">
//                                   <Star size={10} fill="currentColor" />{" "}
//                                   {guide.rating} • {guide.experience} Exp.
//                                 </div>
//                               </div>
//                             </div>
//                             <div className="text-right">
//                               <span className="block font-bold text-lg">
//                                 ₹{guide.price}
//                               </span>
//                               <button
//                                 onClick={() => openBookingModal(guide)}
//                                 className="mt-2 bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-lg hover:bg-gray-800 transition"
//                               >
//                                 Book
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* RIGHT MAP COLUMN */}
//           <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
//             <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
//               <MapComponent userLocation={location} route={plan?.route} />
//             </div>
//           </div>
//         </div>

//         {/* --- BOOKING MODAL (Reusable for Driver & Guide) --- */}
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

//                 <div className="space-y-3">
//                   {/* OPTION: CONFIRM BOOKING (NO RAZORPAY) */}
//                   <button
//                     onClick={handleConfirmBooking}
//                     className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
//                   >
//                     <CheckCircle size={20} />
//                     Confirm Booking
//                   </button>
//                 </div>

//                 <p className="text-[10px] text-gray-400 mt-4">
//                   * Payment to be made directly to the provider upon arrival.
//                 </p>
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
  Phone,
  Loader,
  Compass,
  Car,
  BadgeCheck,
  ExternalLink,
  MapPin,
  Ticket,
  ThumbsUp,
  ThumbsDown,
  Flag,
  MessageSquare,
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

const Planner = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("planner");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);
  const [location, setLocation] = useState({ lat: 27.565, lng: 77.6593 });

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

  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    providerId: null,
    providerName: "",
    price: 500,
  });

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  // GPS & Data Fetching
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  }, []);

  useEffect(() => {
    if (activeTab === "transport") fetchTransportData();
  }, [activeTab, user.token]);

  const fetchTransportData = () => {
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    axios
      .get("http://localhost:5000/api/bookings/drivers", config)
      .then((res) => setProviders(res.data));
    axios
      .get("http://localhost:5000/api/bookings/my", config)
      .then((res) => setMyBookings(res.data));
    axios
      .get("http://localhost:5000/api/admin/public-bus")
      .then((res) => setGovtBuses(res.data));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/plan/generate", {
        userLat: location.lat,
        userLng: location.lng,
      });
      setPlan(res.data);
    } catch (err) {
      alert("Planning failed. Try again.");
    }
    setLoading(false);
  };

  // --- AI LOGIC (Connected to Backend) ---
  const handleSendMessage = async (textOverride = null) => {
    const textToSend = textOverride || chatInput;
    if (!textToSend.trim()) return;

    // 1. Add User Message to UI Immediately
    setChatHistory((prev) => [...prev, { type: "user", text: textToSend }]);
    setChatInput("");
    setIsTyping(true);

    try {
      // 2. Call the Real Backend API
      const config = { headers: { Authorization: `Bearer ${user.token}` } };

      const { data } = await axios.post(
        "http://localhost:5000/api/chat", // Make sure this matches your backend route
        { question: textToSend },
        config
      );

      // 3. Add AI Response from Gemini to UI
      setChatHistory((prev) => [...prev, { type: "ai", text: data.reply }]);
    } catch (error) {
      console.error("Chat Error:", error);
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

  // --- BOOKING LOGIC ---
  const openBookingModal = (provider) => {
    let finalPrice = provider.price || 500;
    if (provider.availableRoutes && provider.availableRoutes.length > 0) {
      finalPrice = provider.availableRoutes[0].price;
    }
    setBookingModal({
      isOpen: true,
      providerId: provider._id,
      providerName: provider.name,
      price: finalPrice,
    });
  };

  const handleConfirmBooking = async () => {
    setBookingModal({ ...bookingModal, isOpen: false });
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5000/api/bookings",
        {
          providerId: bookingModal.providerId,
          amount: bookingModal.price,
          isPaid: false,
          paymentId: null,
          source: "Current Location",
          destination: "Vrindavan Tour",
          date: new Date().toISOString(),
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      alert("✅ Booking Confirmed Successfully!");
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
        `http://localhost:5000/api/bookings/rate/${reviewModal.driverId}`,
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
        `http://localhost:5000/api/bookings/report/${providerId}`,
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
                          className="flex gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-orange-50 transition"
                        >
                          <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm text-gray-500 border border-gray-200">
                            {i + 1}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-800">
                              {step.temple.name}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                              📍 {step.distance} km away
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
                              <span className="text-green-700 px-2 text-xs font-bold flex gap-1">
                                <ThumbsUp size={12} /> {p.likes}
                              </span>
                              <span className="text-red-600 px-2 text-xs font-bold flex gap-1">
                                <ThumbsDown size={12} /> {p.dislikes}
                              </span>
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

            {/* 3. HOTELS TAB */}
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
                    {
                      name: "Radha Residency",
                      price: 2100,
                      rating: 4.5,
                      address: "Opposite Iskcon",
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

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <a
                    href={`https://www.booking.com/searchresults.html?ss=Vrindavan&latitude=${location.lat}&longitude=${location.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition shadow-lg"
                  >
                    Search More Live Availability 🔍
                  </a>
                </div>
              </div>
            )}

            {/* 4. ✨ AI GUIDE TAB ✨ */}
            {activeTab === "guide" && (
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-[600px]">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                      <Bot size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Braj Sahayak AI</h3>
                      <div className="flex items-center gap-1.5 opacity-90">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-xs font-medium">Online</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setChatHistory([])}
                    className="text-white/70 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {chatHistory.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex w-full ${
                        msg.type === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-line ${
                          msg.type === "user"
                            ? "bg-gray-900 text-white rounded-tr-none"
                            : "bg-white text-gray-800 rounded-tl-none border border-gray-200"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="text-xs text-gray-400 ml-4 animate-pulse flex items-center gap-1">
                      <Sparkles size={12} /> Radha is thinking...
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Suggestion Chips & Input */}
                <div className="p-4 bg-white border-t border-gray-100">
                  {/* Suggestions */}
                  <div className="flex gap-2 mb-3 overflow-x-auto pb-2 no-scrollbar">
                    {[
                      "Banke Bihari Timings",
                      "Best Food Spots",
                      "History of Prem Mandir",
                      "Monkey Safety",
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => handleSendMessage(suggestion)}
                        className="whitespace-nowrap px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full border border-orange-100 hover:bg-orange-100 transition"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                      placeholder="Ask about temples, food..."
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
                  <div className="text-center mt-2">
                    <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
                      <Info size={10} /> AI info may vary. Verify critical
                      details.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT MAP COLUMN */}
          <div className="lg:col-span-8 h-[calc(100vh-140px)] sticky top-24 hidden lg:block">
            <div className="h-full bg-white p-2 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
              <MapComponent userLocation={location} route={plan?.route} />
            </div>
          </div>
        </div>

        {/* --- BOOKING MODAL --- */}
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
              <div className="p-6 text-center">
                <p className="text-gray-500 text-sm mb-4">
                  Booking with <br />
                  <span className="font-bold text-gray-900 text-xl block mt-1">
                    {bookingModal.providerName}
                  </span>
                </p>
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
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
                <p className="text-[10px] text-gray-400 mt-4">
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