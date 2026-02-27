
// // import React, { useState, useContext, useEffect } from "react";
// // import axios from "axios";
// // import Navbar from "../components/Navbar";
// // import AuthContext from "../context/AuthContext";
// // import ShareLocationButton from "../components/ShareLocationButton";
// // import {
// //   Save,
// //   User,
// //   MapPin,
// //   Trash2,
// //   Plus,
// //   AlertTriangle,
// //   BadgeCheck,
// //   Flag,
// //   Bell,
// //   Car,
// //   TrendingUp,
// //   Lock,
// //   Navigation,
// //   Calendar,
// //   Phone,
// //   CreditCard,
// //   Clock,
// //   ChevronRight,
// //   ShieldAlert,
// //   ThumbsUp,
// //   ThumbsDown,
// // } from "lucide-react";

// // const ProviderDashboard = () => {
// //   const API_URL = import.meta.env.VITE_API_URL;
// //   const { user, login } = useContext(AuthContext);

// //   const [profile, setProfile] = useState({
// //     name: user?.name || "Driver",
// //     likes: 0,
// //     dislikes: 0,
// //     reviews: [],
// //     isApproved: false,
// //   });

// //   const [formData, setFormData] = useState({
// //     vehicleNumber: "",
// //     serviceType: "E-Rickshaw",
// //     phone: "",
// //   });

// //   const [routes, setRoutes] = useState([]);
// //   const [newRoute, setNewRoute] = useState({ from: "", to: "", price: "" });
// //   const [complaints, setComplaints] = useState([]);
// //   const [bookings, setBookings] = useState([]);
// //   const [activeTab, setActiveTab] = useState("overview");

// //   useEffect(() => {
// //     if (user.token) {
// //       const config = { headers: { Authorization: `Bearer ${user.token}` } };

// //       axios
// //         .get(`${API_URL}/api/bookings/complaints/my`, config)
// //         .then((res) => setComplaints(res.data));
// //       axios
// //         .get(`${API_URL}/api/bookings/my`, config)
// //         .then((res) => setBookings(res.data));
// //       axios
// //         .get(`${API_URL}/api/bookings/my-stats`, config)
// //         .then((res) => {
// //           setProfile(res.data);
// //           setRoutes(res.data.availableRoutes || []);
// //           setFormData({
// //             vehicleNumber: res.data.vehicleNumber || "",
// //             serviceType: res.data.serviceType || "E-Rickshaw",
// //             phone: res.data.phone || "",
// //           });
// //         })
// //         .catch((err) => console.error(err));
// //     }
// //   }, [user.token]);

// //   const handleUpdateProfile = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// //       const { data } = await axios.put(
// //         `${API_URL}/api/bookings/profile`,
// //         formData,
// //         config
// //       );
// //       setProfile((prev) => ({ ...prev, ...data }));
// //       login(data);
// //       alert("✅ Profile Saved Successfully!");
// //     } catch (err) {
// //       alert("Update Failed");
// //     }
// //   };

// //   const handleAddRoute = async () => {
// //     if (!newRoute.from || !newRoute.to || !newRoute.price)
// //       return alert("Fill all details");
// //     try {
// //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// //       const { data } = await axios.post(
// //         `${API_URL}/api/bookings/routes`,
// //         newRoute,
// //         config
// //       );
// //       setRoutes(data);
// //       setNewRoute({ from: "", to: "", price: "" });
// //     } catch (err) {
// //       alert(err.response?.data?.message || "Failed");
// //     }
// //   };

// //   const handleDeleteRoute = async (id) => {
// //     try {
// //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// //       const { data } = await axios.delete(
// //         `${API_URL}/api/bookings/routes/${id}`,
// //         config
// //       );
// //       setRoutes(data);
// //     } catch (err) {
// //       alert("Failed");
// //     }
// //   };

// //   const sortedBookings = bookings.sort(
// //     (a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)
// //   );

// //   return (
// //     <>
// //       <Navbar />
// //       <div className="min-h-screen bg-stone-50 pt-28 pb-12 px-4 font-sans text-stone-800">
// //         <div className="max-w-7xl mx-auto">
// //           {/* HEADER */}
// //           <div className="bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-white p-8 mb-10 relative overflow-hidden">
// //             <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-60"></div>
// //             <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
// //               <div className="flex items-center gap-6">
// //                 <div className="w-20 h-20 rounded-2xl bg-stone-900 text-white flex items-center justify-center text-3xl font-serif font-bold shadow-lg">
// //                   {profile.name.charAt(0)}
// //                 </div>
// //                 <div>
// //                   <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
// //                     {profile.name}
// //                   </h1>
// //                   <div className="flex flex-wrap items-center gap-3 mt-2">
// //                     {profile.isApproved ? (
// //                       <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-green-200">
// //                         <BadgeCheck
// //                           size={14}
// //                           className="fill-green-600 text-white"
// //                         />{" "}
// //                         Verified Partner
// //                       </span>
// //                     ) : (
// //                       <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-amber-200">
// //                         <AlertTriangle size={14} /> Verification Pending
// //                       </span>
// //                     )}
// //                     <span className="text-sm text-stone-500 font-mono bg-stone-100 px-2 py-0.5 rounded">
// //                       {formData.vehicleNumber || "Vehicle N/A"}
// //                     </span>
// //                   </div>
// //                 </div>
// //               </div>
// //               <div className="flex gap-4 w-full md:w-auto">
// //                 <div className="flex-1 md:flex-none bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center min-w-[120px]">
// //                   <div className="flex items-center justify-center gap-2 text-stone-400 mb-1">
// //                     <ThumbsUp size={14} />{" "}
// //                     <span className="text-xs font-bold uppercase tracking-wider">
// //                       Likes
// //                     </span>
// //                   </div>
// //                   <span className="text-2xl font-bold text-stone-900">
// //                     {profile.likes}
// //                   </span>
// //                 </div>
// //                 <div className="flex-1 md:flex-none bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center min-w-[120px]">
// //                   <div className="flex items-center justify-center gap-2 text-stone-400 mb-1">
// //                     <ThumbsDown size={14} />{" "}
// //                     <span className="text-xs font-bold uppercase tracking-wider">
// //                       Dislikes
// //                     </span>
// //                   </div>
// //                   <span className="text-2xl font-bold text-stone-900">
// //                     {profile.dislikes}
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="grid lg:grid-cols-4 gap-8">
// //             {/* SIDEBAR */}
// //             <div className="space-y-3 sticky top-32 h-fit">
// //               {[
// //                 { id: "overview", label: "Dashboard", icon: TrendingUp },
// //                 { id: "routes", label: "My Routes", icon: MapPin },
// //                 { id: "profile", label: "Vehicle & Profile", icon: Car },
// //               ].map((tab) => (
// //                 <button
// //                   key={tab.id}
// //                   onClick={() => setActiveTab(tab.id)}
// //                   className={`w-full text-left px-6 py-4 rounded-2xl font-bold flex items-center gap-4 transition-all duration-300 ${
// //                     activeTab === tab.id
// //                       ? "bg-stone-900 text-white shadow-xl shadow-stone-900/20 transform scale-105"
// //                       : "bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-800"
// //                   }`}
// //                 >
// //                   <tab.icon
// //                     size={20}
// //                     className={activeTab === tab.id ? "text-amber-400" : ""}
// //                   />{" "}
// //                   {tab.label}{" "}
// //                   {activeTab === tab.id && (
// //                     <ChevronRight size={16} className="ml-auto opacity-50" />
// //                   )}
// //                 </button>
// //               ))}
// //             </div>

// //             {/* CONTENT */}
// //             <div className="lg:col-span-3">
// //               {/* TAB 1: OVERVIEW */}
// //               {activeTab === "overview" && (
// //                 <div className="space-y-8 animate-fade-in">
// //                   <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
// //                     <div className="flex justify-between items-center mb-8">
// //                       <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
// //                         <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
// //                           <Navigation size={24} />
// //                         </div>{" "}
// //                         Your Bookings
// //                       </h2>
// //                       <span className="bg-stone-100 text-stone-600 text-xs font-bold px-3 py-1.5 rounded-full border border-stone-200">
// //                         {sortedBookings.length} Total
// //                       </span>
// //                     </div>
// //                     {sortedBookings.length > 0 ? (
// //                       <div className="space-y-4">
// //                         {sortedBookings.map((booking) => (
// //                           <div
// //                             key={booking._id}
// //                             className="bg-stone-50/50 hover:bg-white p-6 rounded-3xl border border-stone-200 hover:border-amber-200 transition-all duration-300 hover:shadow-lg group"
// //                           >
// //                             <div className="flex flex-col md:flex-row justify-between gap-6">
// //                               <div className="flex-1 space-y-4">
// //                                 <div className="flex items-center justify-between md:justify-start gap-3">
// //                                   <h3 className="font-bold text-lg text-stone-900">
// //                                     {booking.visitor?.name || "Guest Visitor"}
// //                                   </h3>
// //                                   <span
// //                                     className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide border ${
// //                                       booking.status === "Confirmed"
// //                                         ? "bg-green-50 text-green-700 border-green-200"
// //                                         : "bg-red-50 text-red-700 border-red-200"
// //                                     }`}
// //                                   >
// //                                     {booking.status}
// //                                   </span>
// //                                 </div>
// //                                 <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
// //                                   <div className="flex items-center gap-2 text-stone-500">
// //                                     <Phone size={14} />{" "}
// //                                     {booking.visitor?.phone || "N/A"}
// //                                   </div>
// //                                   <div className="flex items-center gap-2 text-stone-900 font-bold">
// //                                     <CreditCard
// //                                       size={14}
// //                                       className="text-amber-600"
// //                                     />{" "}
// //                                     ₹{booking.amount}
// //                                   </div>
// //                                   <div className="flex items-center gap-2 text-stone-500">
// //                                     <Calendar size={14} />{" "}
// //                                     {new Date(
// //                                       booking.date || booking.createdAt
// //                                     ).toLocaleDateString()}
// //                                   </div>
// //                                   <div className="flex items-center gap-2 text-stone-500">
// //                                     <Clock size={14} />{" "}
// //                                     {new Date(
// //                                       booking.date || booking.createdAt
// //                                     ).toLocaleTimeString([], {
// //                                       hour: "2-digit",
// //                                       minute: "2-digit",
// //                                     })}
// //                                   </div>
// //                                 </div>
// //                                 <div className="flex items-center gap-3 text-sm pt-2">
// //                                   <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm">
// //                                     <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
// //                                     <span className="font-medium">
// //                                       {booking.source || "Unknown"}
// //                                     </span>
// //                                   </div>
// //                                   <span className="text-stone-300">➝</span>
// //                                   <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm">
// //                                     <div className="w-2 h-2 bg-stone-900 rounded-full"></div>
// //                                     <span className="font-medium">
// //                                       {booking.destination || "Unknown"}
// //                                     </span>
// //                                   </div>
// //                                 </div>
// //                               </div>
// //                               <div className="md:w-64 flex flex-col justify-center border-t md:border-t-0 md:border-l border-stone-200 md:pl-6 pt-6 md:pt-0">
// //                                 {booking.status === "Confirmed" ? (
// //                                   <div className="space-y-3">
// //                                     <p className="text-xs font-bold text-stone-400 uppercase tracking-wider text-center">
// //                                       Actions
// //                                     </p>
// //                                     <ShareLocationButton
// //                                       bookingId={booking._id}
// //                                     />
// //                                   </div>
// //                                 ) : (
// //                                   <div className="text-center py-4 bg-stone-100 rounded-xl">
// //                                     <p className="text-stone-400 text-sm italic">
// //                                       Cancelled
// //                                     </p>
// //                                   </div>
// //                                 )}
// //                               </div>
// //                             </div>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     ) : (
// //                       <div className="text-center py-16 bg-stone-50 rounded-[2rem] border border-dashed border-stone-300">
// //                         <Navigation
// //                           className="mx-auto text-stone-300 mb-4"
// //                           size={48}
// //                         />
// //                         <p className="text-stone-500 font-medium text-lg">
// //                           No active bookings.
// //                         </p>
// //                         <p className="text-sm text-stone-400">
// //                           Wait for visitors to find you.
// //                         </p>
// //                       </div>
// //                     )}
// //                   </div>
// //                   <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
// //                     <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-6">
// //                       <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
// //                         <Bell size={24} />
// //                       </div>{" "}
// //                       Inbox
// //                     </h2>
// //                     <div className="grid md:grid-cols-2 gap-8">
// //                       <div>
// //                         <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
// //                           <ShieldAlert size={16} /> Official Reports
// //                         </h3>
// //                         {complaints.length === 0 ? (
// //                           <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-100">
// //                             <p className="text-sm text-stone-400">
// //                               Clean record! No complaints.
// //                             </p>
// //                           </div>
// //                         ) : (
// //                           <div className="space-y-3">
// //                             {complaints.map((c, i) => (
// //                               <div
// //                                 key={i}
// //                                 className="bg-red-50 p-4 rounded-2xl border border-red-100 flex items-start gap-3"
// //                               >
// //                                 <Flag
// //                                   className="text-red-500 mt-1 shrink-0"
// //                                   size={16}
// //                                 />
// //                                 <div>
// //                                   <p className="text-red-800 font-bold text-sm">
// //                                     Issue Reported
// //                                   </p>
// //                                   <p className="text-red-600 text-sm mt-1">
// //                                     "{c.reason}"
// //                                   </p>
// //                                 </div>
// //                               </div>
// //                             ))}
// //                           </div>
// //                         )}
// //                       </div>
// //                       <div>
// //                         <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
// //                           <User size={16} /> Recent Reviews
// //                         </h3>
// //                         <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar pr-2">
// //                           {profile.reviews && profile.reviews.length > 0 ? (
// //                             profile.reviews
// //                               .slice()
// //                               .reverse()
// //                               .map((r, i) => (
// //                                 <div
// //                                   key={i}
// //                                   className="bg-stone-50 p-4 rounded-2xl border border-stone-200"
// //                                 >
// //                                   <div className="flex justify-between items-center mb-2">
// //                                     <span className="font-bold text-sm text-stone-800">
// //                                       {r.visitorName || "Visitor"}
// //                                     </span>
// //                                     <span className="text-[10px] text-stone-400 font-mono">
// //                                       {new Date(
// //                                         r.createdAt
// //                                       ).toLocaleDateString()}
// //                                     </span>
// //                                   </div>
// //                                   <p className="text-stone-600 text-sm italic">
// //                                     "{r.comment}"
// //                                   </p>
// //                                 </div>
// //                               ))
// //                           ) : (
// //                             <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-100">
// //                               <p className="text-sm text-stone-400">
// //                                 No reviews yet.
// //                               </p>
// //                             </div>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* TAB 2: ROUTES */}
// //               {activeTab === "routes" && (
// //                 <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
// //                   <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-8">
// //                     <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
// //                       <MapPin size={24} />
// //                     </div>{" "}
// //                     Route Manager
// //                   </h2>
// //                   {profile.isApproved ? (
// //                     <>
// //                       <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 mb-8">
// //                         <h3 className="text-sm font-bold text-blue-800 uppercase mb-4">
// //                           Add New Route
// //                         </h3>
// //                         <div className="flex flex-col md:flex-row gap-3">
// //                           <input
// //                             placeholder="From (e.g. Mathura)"
// //                             className="flex-1 p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
// //                             value={newRoute.from}
// //                             onChange={(e) =>
// //                               setNewRoute({ ...newRoute, from: e.target.value })
// //                             }
// //                           />
// //                           <input
// //                             placeholder="To (e.g. Vrindavan)"
// //                             className="flex-1 p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
// //                             value={newRoute.to}
// //                             onChange={(e) =>
// //                               setNewRoute({ ...newRoute, to: e.target.value })
// //                             }
// //                           />
// //                           <div className="relative w-full md:w-32">
// //                             <span className="absolute left-3 top-3 text-stone-400 text-sm">
// //                               ₹
// //                             </span>
// //                             <input
// //                               type="number"
// //                               placeholder="Price"
// //                               className="w-full p-3 pl-6 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
// //                               value={newRoute.price}
// //                               onChange={(e) =>
// //                                 setNewRoute({
// //                                   ...newRoute,
// //                                   price: e.target.value,
// //                                 })
// //                               }
// //                             />
// //                           </div>
// //                           <button
// //                             onClick={handleAddRoute}
// //                             className="bg-stone-900 text-white p-3 rounded-xl hover:bg-black transition shadow-lg flex items-center justify-center gap-2"
// //                           >
// //                             <Plus size={20} />{" "}
// //                             <span className="md:hidden">Add</span>
// //                           </button>
// //                         </div>
// //                       </div>
// //                       <div className="space-y-3">
// //                         {routes.map((r, i) => (
// //                           <div
// //                             key={i}
// //                             className="flex justify-between items-center p-5 bg-white border border-stone-200 rounded-2xl hover:shadow-md transition-all group"
// //                           >
// //                             <div className="flex items-center gap-4">
// //                               <div className="w-2 h-2 rounded-full bg-stone-300 group-hover:bg-blue-500 transition-colors"></div>
// //                               <span className="font-bold text-stone-800">
// //                                 {r.from}{" "}
// //                                 <span className="text-stone-300 mx-2">➝</span>{" "}
// //                                 {r.to}
// //                               </span>
// //                             </div>
// //                             <div className="flex items-center gap-4">
// //                               <span className="bg-stone-100 text-stone-700 text-sm font-bold px-3 py-1 rounded-lg border border-stone-200">
// //                                 ₹{r.price}
// //                               </span>
// //                               <button
// //                                 onClick={() => handleDeleteRoute(r._id)}
// //                                 className="text-stone-400 hover:text-red-500 transition p-2 hover:bg-red-50 rounded-lg"
// //                               >
// //                                 <Trash2 size={18} />
// //                               </button>
// //                             </div>
// //                           </div>
// //                         ))}
// //                         {routes.length === 0 && (
// //                           <p className="text-center text-stone-400 py-8 italic">
// //                             No routes added yet.
// //                           </p>
// //                         )}
// //                       </div>
// //                     </>
// //                   ) : (
// //                     <div className="text-center py-16 bg-amber-50 rounded-[2rem] border border-amber-200 border-dashed">
// //                       <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
// //                         <AlertTriangle size={32} />
// //                       </div>
// //                       <h3 className="font-bold text-amber-900 text-lg">
// //                         Account Verification Pending
// //                       </h3>
// //                       <p className="text-amber-700/80 max-w-sm mx-auto mt-2">
// //                         You can manage your routes once the administrator
// //                         approves your profile details.
// //                       </p>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}

// //               {/* TAB 3: PROFILE */}
// //               {activeTab === "profile" && (
// //                 <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
// //                   <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-8">
// //                     <div className="p-2 bg-stone-100 text-stone-700 rounded-xl">
// //                       <Car size={24} />
// //                     </div>{" "}
// //                     Vehicle & Contact Info
// //                   </h2>
// //                   {profile.isApproved && (
// //                     <div className="mb-8 bg-blue-50 border border-blue-100 text-blue-800 text-sm font-medium p-4 rounded-2xl flex items-center gap-3">
// //                       <Lock size={18} className="shrink-0" />{" "}
// //                       <div>
// //                         <span className="font-bold block">Profile Locked</span>
// //                         Your vehicle details are verified. Contact admin to
// //                         update them.
// //                       </div>
// //                     </div>
// //                   )}
// //                   <div className="space-y-6 max-w-lg">
// //                     <div>
// //                       <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
// //                         Service Type
// //                       </label>
// //                       <div className="relative">
// //                         <select
// //                           disabled={profile.isApproved}
// //                           className={`w-full p-4 rounded-xl border appearance-none ${
// //                             profile.isApproved
// //                               ? "bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed"
// //                               : "bg-white border-stone-300 text-stone-900 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
// //                           }`}
// //                           value={formData.serviceType}
// //                           onChange={(e) =>
// //                             setFormData({
// //                               ...formData,
// //                               serviceType: e.target.value,
// //                             })
// //                           }
// //                         >
// //                           <option>E-Rickshaw</option>
// //                           <option>Auto Rickshaw</option>
// //                           <option>Taxi</option>
// //                           <option>SUV</option>
// //                         </select>
// //                         <ChevronRight
// //                           className="absolute right-4 top-4 text-stone-400 rotate-90 pointer-events-none"
// //                           size={16}
// //                         />
// //                       </div>
// //                     </div>
// //                     <div>
// //                       <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
// //                         Vehicle Number
// //                       </label>
// //                       <input
// //                         disabled={profile.isApproved}
// //                         className={`w-full p-4 rounded-xl border ${
// //                           profile.isApproved
// //                             ? "bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed"
// //                             : "bg-white border-stone-300 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
// //                         }`}
// //                         placeholder="UP-85-AB-1234"
// //                         value={formData.vehicleNumber}
// //                         onChange={(e) =>
// //                           setFormData({
// //                             ...formData,
// //                             vehicleNumber: e.target.value,
// //                           })
// //                         }
// //                       />
// //                     </div>
// //                     <div>
// //                       <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
// //                         Phone Number
// //                       </label>
// //                       <input
// //                         className="w-full p-4 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
// //                         placeholder="Phone"
// //                         value={formData.phone}
// //                         onChange={(e) =>
// //                           setFormData({ ...formData, phone: e.target.value })
// //                         }
// //                       />
// //                     </div>
// //                     <button
// //                       onClick={handleUpdateProfile}
// //                       className="w-full bg-stone-900 text-white p-4 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-black transition shadow-xl shadow-stone-900/10 mt-4"
// //                     >
// //                       <Save size={18} /> Save Changes
// //                     </button>
// //                   </div>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };
// // export default ProviderDashboard;
// import React, { useState, useContext, useEffect } from "react";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import AuthContext from "../context/AuthContext";
// import {
//   Save,
//   User,
//   MapPin,
//   Trash2,
//   Plus,
//   AlertTriangle,
//   BadgeCheck,
//   Flag,
//   Bell,
//   Car,
//   TrendingUp,
//   Lock,
//   Navigation,
//   Calendar,
//   Phone,
//   CreditCard,
//   Clock,
//   ChevronRight,
//   ShieldAlert,
//   ThumbsUp,
//   ThumbsDown,
//   KeyRound, // 👈 Icon for OTP
// } from "lucide-react";

// const ProviderDashboard = () => {
//   const API_URL = import.meta.env.VITE_API_URL;
//   const { user, login } = useContext(AuthContext);

//   const [profile, setProfile] = useState({
//     name: user?.name || "Driver",
//     likes: 0,
//     dislikes: 0,
//     reviews: [],
//     isApproved: false,
//   });

//   const [formData, setFormData] = useState({
//     vehicleNumber: "",
//     serviceType: "E-Rickshaw",
//     phone: "",
//   });

//   const [routes, setRoutes] = useState([]);
//   const [newRoute, setNewRoute] = useState({ from: "", to: "", price: "" });
//   const [complaints, setComplaints] = useState([]);
//   const [bookings, setBookings] = useState([]);
//   const [activeTab, setActiveTab] = useState("overview");

//   useEffect(() => {
//     if (user.token) {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };
//       fetchData(config);
//     }
//   }, [user.token]);

//   const fetchData = (config) => {
//     axios
//       .get(`${API_URL}/api/bookings/complaints/my`, config)
//       .then((res) => setComplaints(res.data));
//     axios
//       .get(`${API_URL}/api/bookings/my`, config)
//       .then((res) => setBookings(res.data));
//     axios
//       .get(`${API_URL}/api/bookings/my-stats`, config)
//       .then((res) => {
//         setProfile(res.data);
//         setRoutes(res.data.availableRoutes || []);
//         setFormData({
//           vehicleNumber: res.data.vehicleNumber || "",
//           serviceType: res.data.serviceType || "E-Rickshaw",
//           phone: res.data.phone || "",
//         });
//       })
//       .catch((err) => console.error(err));
//   };

//   // 👇 HANDLE OTP VERIFICATION
//   const handleVerifyOTP = async (bookingId) => {
//     const otp = prompt(
//       "🔑 Enter Customer OTP to Start Ride & Release Payment:"
//     );
//     if (!otp) return;

//     try {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };
//       const { data } = await axios.post(
//         `${API_URL}/api/bookings/verify-otp`,
//         { bookingId, otp },
//         config
//       );
//       alert(data.message);
//       fetchData(config); // Refresh data to show Completed status
//     } catch (err) {
//       alert(err.response?.data?.message || "Invalid OTP. Try again.");
//     }
//   };

//   const handleUpdateProfile = async (e) => {
//     e.preventDefault();
//     try {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };
//       const { data } = await axios.put(
//         `${API_URL}/api/bookings/profile`,
//         formData,
//         config
//       );
//       setProfile((prev) => ({ ...prev, ...data }));
//       login(data);
//       alert("✅ Profile Saved Successfully!");
//     } catch (err) {
//       alert("Update Failed");
//     }
//   };

//   const handleAddRoute = async () => {
//     if (!newRoute.from || !newRoute.to || !newRoute.price)
//       return alert("Fill all details");
//     try {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };
//       const { data } = await axios.post(
//         `${API_URL}/api/bookings/routes`,
//         newRoute,
//         config
//       );
//       setRoutes(data);
//       setNewRoute({ from: "", to: "", price: "" });
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed");
//     }
//   };

//   const handleDeleteRoute = async (id) => {
//     try {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };
//       const { data } = await axios.delete(
//         `${API_URL}/api/bookings/routes/${id}`,
//         config
//       );
//       setRoutes(data);
//     } catch (err) {
//       alert("Failed");
//     }
//   };

//   const sortedBookings = bookings.sort(
//     (a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)
//   );

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen bg-stone-50 pt-28 pb-12 px-4 font-sans text-stone-800">
//         <div className="max-w-7xl mx-auto">
//           {/* HEADER */}
//           <div className="bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-white p-8 mb-10 relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-60"></div>
//             <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//               <div className="flex items-center gap-6">
//                 <div className="w-20 h-20 rounded-2xl bg-stone-900 text-white flex items-center justify-center text-3xl font-serif font-bold shadow-lg">
//                   {profile.name.charAt(0)}
//                 </div>
//                 <div>
//                   <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
//                     {profile.name}
//                   </h1>
//                   <div className="flex flex-wrap items-center gap-3 mt-2">
//                     {profile.isApproved ? (
//                       <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-green-200">
//                         <BadgeCheck
//                           size={14}
//                           className="fill-green-600 text-white"
//                         />{" "}
//                         Verified Partner
//                       </span>
//                     ) : (
//                       <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-amber-200">
//                         <AlertTriangle size={14} /> Verification Pending
//                       </span>
//                     )}
//                     <span className="text-sm text-stone-500 font-mono bg-stone-100 px-2 py-0.5 rounded">
//                       {formData.vehicleNumber || "Vehicle N/A"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <div className="flex gap-4 w-full md:w-auto">
//                 <div className="flex-1 md:flex-none bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center min-w-[120px]">
//                   <div className="flex items-center justify-center gap-2 text-stone-400 mb-1">
//                     <ThumbsUp size={14} />{" "}
//                     <span className="text-xs font-bold uppercase tracking-wider">
//                       Likes
//                     </span>
//                   </div>
//                   <span className="text-2xl font-bold text-stone-900">
//                     {profile.likes}
//                   </span>
//                 </div>
//                 <div className="flex-1 md:flex-none bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center min-w-[120px]">
//                   <div className="flex items-center justify-center gap-2 text-stone-400 mb-1">
//                     <ThumbsDown size={14} />{" "}
//                     <span className="text-xs font-bold uppercase tracking-wider">
//                       Dislikes
//                     </span>
//                   </div>
//                   <span className="text-2xl font-bold text-stone-900">
//                     {profile.dislikes}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="grid lg:grid-cols-4 gap-8">
//             {/* SIDEBAR */}
//             <div className="space-y-3 sticky top-32 h-fit">
//               {[
//                 { id: "overview", label: "Dashboard", icon: TrendingUp },
//                 { id: "routes", label: "My Routes", icon: MapPin },
//                 { id: "profile", label: "Vehicle & Profile", icon: Car },
//               ].map((tab) => (
//                 <button
//                   key={tab.id}
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`w-full text-left px-6 py-4 rounded-2xl font-bold flex items-center gap-4 transition-all duration-300 ${
//                     activeTab === tab.id
//                       ? "bg-stone-900 text-white shadow-xl shadow-stone-900/20 transform scale-105"
//                       : "bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-800"
//                   }`}
//                 >
//                   <tab.icon
//                     size={20}
//                     className={activeTab === tab.id ? "text-amber-400" : ""}
//                   />{" "}
//                   {tab.label}{" "}
//                   {activeTab === tab.id && (
//                     <ChevronRight size={16} className="ml-auto opacity-50" />
//                   )}
//                 </button>
//               ))}
//             </div>

//             {/* CONTENT */}
//             <div className="lg:col-span-3">
//               {/* TAB 1: OVERVIEW */}
//               {activeTab === "overview" && (
//                 <div className="space-y-8 animate-fade-in">
//                   <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
//                     <div className="flex justify-between items-center mb-8">
//                       <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
//                         <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
//                           <Navigation size={24} />
//                         </div>{" "}
//                         Your Bookings
//                       </h2>
//                       <span className="bg-stone-100 text-stone-600 text-xs font-bold px-3 py-1.5 rounded-full border border-stone-200">
//                         {sortedBookings.length} Total
//                       </span>
//                     </div>
//                     {sortedBookings.length > 0 ? (
//                       <div className="space-y-4">
//                         {sortedBookings.map((booking) => (
//                           <div
//                             key={booking._id}
//                             className="bg-stone-50/50 hover:bg-white p-6 rounded-3xl border border-stone-200 hover:border-amber-200 transition-all duration-300 hover:shadow-lg group"
//                           >
//                             <div className="flex flex-col md:flex-row justify-between gap-6">
//                               <div className="flex-1 space-y-4">
//                                 <div className="flex items-center justify-between md:justify-start gap-3">
//                                   <h3 className="font-bold text-lg text-stone-900">
//                                     {booking.visitor?.name || "Guest Visitor"}
//                                   </h3>
//                                   <span
//                                     className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide border ${
//                                       booking.status === "Completed"
//                                         ? "bg-green-50 text-green-700 border-green-200"
//                                         : "bg-orange-50 text-orange-700 border-orange-200"
//                                     }`}
//                                   >
//                                     {booking.status || "Pending"}
//                                   </span>
//                                 </div>
//                                 <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
//                                   <div className="flex items-center gap-2 text-stone-500">
//                                     <Phone size={14} />{" "}
//                                     {booking.visitor?.phone || "N/A"}
//                                   </div>
//                                   <div className="flex items-center gap-2 text-stone-900 font-bold">
//                                     <CreditCard
//                                       size={14}
//                                       className="text-amber-600"
//                                     />{" "}
//                                     ₹{booking.amount}
//                                   </div>
//                                   <div className="flex items-center gap-2 text-stone-500">
//                                     <Calendar size={14} />{" "}
//                                     {new Date(
//                                       booking.date || booking.createdAt
//                                     ).toLocaleDateString()}
//                                   </div>
//                                   <div className="flex items-center gap-2 text-stone-500">
//                                     <Clock size={14} />{" "}
//                                     {new Date(
//                                       booking.date || booking.createdAt
//                                     ).toLocaleTimeString([], {
//                                       hour: "2-digit",
//                                       minute: "2-digit",
//                                     })}
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center gap-3 text-sm pt-2">
//                                   <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm">
//                                     <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
//                                     <span className="font-medium">
//                                       {booking.source || "Unknown"}
//                                     </span>
//                                   </div>
//                                   <span className="text-stone-300">➝</span>
//                                   <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm">
//                                     <div className="w-2 h-2 bg-stone-900 rounded-full"></div>
//                                     <span className="font-medium">
//                                       {booking.destination || "Unknown"}
//                                     </span>
//                                   </div>
//                                 </div>
//                               </div>

//                               {/* 👇 ACTIONS SECTION */}
//                               <div className="md:w-64 flex flex-col justify-center border-t md:border-t-0 md:border-l border-stone-200 md:pl-6 pt-6 md:pt-0">
//                                 {booking.status === "Completed" ? (
//                                   <div className="text-center py-4 bg-green-50 rounded-xl border border-green-100">
//                                     <p className="text-green-700 font-bold text-sm">
//                                       Ride Completed ✅
//                                     </p>
//                                   </div>
//                                 ) : (
//                                   <div className="space-y-3">
//                                     <p className="text-xs font-bold text-stone-400 uppercase tracking-wider text-center">
//                                       Action Required
//                                     </p>
//                                     <button
//                                       onClick={() =>
//                                         handleVerifyOTP(booking._id)
//                                       }
//                                       className="w-full bg-stone-900 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-black transition shadow-lg shadow-stone-900/10"
//                                     >
//                                       <KeyRound
//                                         size={16}
//                                         className="text-amber-400"
//                                       />{" "}
//                                       Start Ride (Enter OTP)
//                                     </button>
//                                   </div>
//                                 )}
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     ) : (
//                       <div className="text-center py-16 bg-stone-50 rounded-[2rem] border border-dashed border-stone-300">
//                         <Navigation
//                           className="mx-auto text-stone-300 mb-4"
//                           size={48}
//                         />
//                         <p className="text-stone-500 font-medium text-lg">
//                           No active bookings.
//                         </p>
//                         <p className="text-sm text-stone-400">
//                           Wait for visitors to find you.
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                   <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
//                     <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-6">
//                       <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
//                         <Bell size={24} />
//                       </div>{" "}
//                       Inbox
//                     </h2>
//                     <div className="grid md:grid-cols-2 gap-8">
//                       <div>
//                         <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
//                           <ShieldAlert size={16} /> Official Reports
//                         </h3>
//                         {complaints.length === 0 ? (
//                           <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-100">
//                             <p className="text-sm text-stone-400">
//                               Clean record! No complaints.
//                             </p>
//                           </div>
//                         ) : (
//                           <div className="space-y-3">
//                             {complaints.map((c, i) => (
//                               <div
//                                 key={i}
//                                 className="bg-red-50 p-4 rounded-2xl border border-red-100 flex items-start gap-3"
//                               >
//                                 <Flag
//                                   className="text-red-500 mt-1 shrink-0"
//                                   size={16}
//                                 />
//                                 <div>
//                                   <p className="text-red-800 font-bold text-sm">
//                                     Issue Reported
//                                   </p>
//                                   <p className="text-red-600 text-sm mt-1">
//                                     "{c.reason}"
//                                   </p>
//                                 </div>
//                               </div>
//                             ))}
//                           </div>
//                         )}
//                       </div>
//                       <div>
//                         <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
//                           <User size={16} /> Recent Reviews
//                         </h3>
//                         <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar pr-2">
//                           {profile.reviews && profile.reviews.length > 0 ? (
//                             profile.reviews
//                               .slice()
//                               .reverse()
//                               .map((r, i) => (
//                                 <div
//                                   key={i}
//                                   className="bg-stone-50 p-4 rounded-2xl border border-stone-200"
//                                 >
//                                   <div className="flex justify-between items-center mb-2">
//                                     <span className="font-bold text-sm text-stone-800">
//                                       {r.visitorName || "Visitor"}
//                                     </span>
//                                     <span className="text-[10px] text-stone-400 font-mono">
//                                       {new Date(
//                                         r.createdAt
//                                       ).toLocaleDateString()}
//                                     </span>
//                                   </div>
//                                   <p className="text-stone-600 text-sm italic">
//                                     "{r.comment}"
//                                   </p>
//                                 </div>
//                               ))
//                           ) : (
//                             <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-100">
//                               <p className="text-sm text-stone-400">
//                                 No reviews yet.
//                               </p>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* TAB 2: ROUTES */}
//               {activeTab === "routes" && (
//                 <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
//                   <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-8">
//                     <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
//                       <MapPin size={24} />
//                     </div>{" "}
//                     Route Manager
//                   </h2>
//                   {profile.isApproved ? (
//                     <>
//                       <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 mb-8">
//                         <h3 className="text-sm font-bold text-blue-800 uppercase mb-4">
//                           Add New Route
//                         </h3>
//                         <div className="flex flex-col md:flex-row gap-3">
//                           <input
//                             placeholder="From (e.g. Mathura)"
//                             className="flex-1 p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
//                             value={newRoute.from}
//                             onChange={(e) =>
//                               setNewRoute({ ...newRoute, from: e.target.value })
//                             }
//                           />
//                           <input
//                             placeholder="To (e.g. Vrindavan)"
//                             className="flex-1 p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
//                             value={newRoute.to}
//                             onChange={(e) =>
//                               setNewRoute({ ...newRoute, to: e.target.value })
//                             }
//                           />
//                           <div className="relative w-full md:w-32">
//                             <span className="absolute left-3 top-3 text-stone-400 text-sm">
//                               ₹
//                             </span>
//                             <input
//                               type="number"
//                               placeholder="Price"
//                               className="w-full p-3 pl-6 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
//                               value={newRoute.price}
//                               onChange={(e) =>
//                                 setNewRoute({
//                                   ...newRoute,
//                                   price: e.target.value,
//                                 })
//                               }
//                             />
//                           </div>
//                           <button
//                             onClick={handleAddRoute}
//                             className="bg-stone-900 text-white p-3 rounded-xl hover:bg-black transition shadow-lg flex items-center justify-center gap-2"
//                           >
//                             <Plus size={20} />{" "}
//                             <span className="md:hidden">Add</span>
//                           </button>
//                         </div>
//                       </div>
//                       <div className="space-y-3">
//                         {routes.map((r, i) => (
//                           <div
//                             key={i}
//                             className="flex justify-between items-center p-5 bg-white border border-stone-200 rounded-2xl hover:shadow-md transition-all group"
//                           >
//                             <div className="flex items-center gap-4">
//                               <div className="w-2 h-2 rounded-full bg-stone-300 group-hover:bg-blue-500 transition-colors"></div>
//                               <span className="font-bold text-stone-800">
//                                 {r.from}{" "}
//                                 <span className="text-stone-300 mx-2">➝</span>{" "}
//                                 {r.to}
//                               </span>
//                             </div>
//                             <div className="flex items-center gap-4">
//                               <span className="bg-stone-100 text-stone-700 text-sm font-bold px-3 py-1 rounded-lg border border-stone-200">
//                                 ₹{r.price}
//                               </span>
//                               <button
//                                 onClick={() => handleDeleteRoute(r._id)}
//                                 className="text-stone-400 hover:text-red-500 transition p-2 hover:bg-red-50 rounded-lg"
//                               >
//                                 <Trash2 size={18} />
//                               </button>
//                             </div>
//                           </div>
//                         ))}
//                         {routes.length === 0 && (
//                           <p className="text-center text-stone-400 py-8 italic">
//                             No routes added yet.
//                           </p>
//                         )}
//                       </div>
//                     </>
//                   ) : (
//                     <div className="text-center py-16 bg-amber-50 rounded-[2rem] border border-amber-200 border-dashed">
//                       <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
//                         <AlertTriangle size={32} />
//                       </div>
//                       <h3 className="font-bold text-amber-900 text-lg">
//                         Account Verification Pending
//                       </h3>
//                       <p className="text-amber-700/80 max-w-sm mx-auto mt-2">
//                         You can manage your routes once the administrator
//                         approves your profile details.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* TAB 3: PROFILE */}
//               {activeTab === "profile" && (
//                 <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
//                   <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-8">
//                     <div className="p-2 bg-stone-100 text-stone-700 rounded-xl">
//                       <Car size={24} />
//                     </div>{" "}
//                     Vehicle & Contact Info
//                   </h2>
//                   {profile.isApproved && (
//                     <div className="mb-8 bg-blue-50 border border-blue-100 text-blue-800 text-sm font-medium p-4 rounded-2xl flex items-center gap-3">
//                       <Lock size={18} className="shrink-0" />{" "}
//                       <div>
//                         <span className="font-bold block">Profile Locked</span>
//                         Your vehicle details are verified. Contact admin to
//                         update them.
//                       </div>
//                     </div>
//                   )}
//                   <div className="space-y-6 max-w-lg">
//                     <div>
//                       <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
//                         Service Type
//                       </label>
//                       <div className="relative">
//                         <select
//                           disabled={profile.isApproved}
//                           className={`w-full p-4 rounded-xl border appearance-none ${
//                             profile.isApproved
//                               ? "bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed"
//                               : "bg-white border-stone-300 text-stone-900 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
//                           }`}
//                           value={formData.serviceType}
//                           onChange={(e) =>
//                             setFormData({
//                               ...formData,
//                               serviceType: e.target.value,
//                             })
//                           }
//                         >
//                           <option>E-Rickshaw</option>
//                           <option>Auto Rickshaw</option>
//                           <option>Taxi</option>
//                           <option>SUV</option>
//                         </select>
//                         <ChevronRight
//                           className="absolute right-4 top-4 text-stone-400 rotate-90 pointer-events-none"
//                           size={16}
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
//                         Vehicle Number
//                       </label>
//                       <input
//                         disabled={profile.isApproved}
//                         className={`w-full p-4 rounded-xl border ${
//                           profile.isApproved
//                             ? "bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed"
//                             : "bg-white border-stone-300 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
//                         }`}
//                         placeholder="UP-85-AB-1234"
//                         value={formData.vehicleNumber}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             vehicleNumber: e.target.value,
//                           })
//                         }
//                       />
//                     </div>
//                     <div>
//                       <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
//                         Phone Number
//                       </label>
//                       <input
//                         className="w-full p-4 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
//                         placeholder="Phone"
//                         value={formData.phone}
//                         onChange={(e) =>
//                           setFormData({ ...formData, phone: e.target.value })
//                         }
//                       />
//                     </div>
//                     <button
//                       onClick={handleUpdateProfile}
//                       className="w-full bg-stone-900 text-white p-4 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-black transition shadow-xl shadow-stone-900/10 mt-4"
//                     >
//                       <Save size={18} /> Save Changes
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
// export default ProviderDashboard;


import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import AuthContext from "../context/AuthContext";
import {
  Save,
  User,
  MapPin,
  Trash2,
  Plus,
  AlertTriangle,
  BadgeCheck,
  Flag,
  Bell,
  Car,
  TrendingUp,
  Lock,
  Navigation,
  Calendar,
  Phone,
  CreditCard,
  Clock,
  ChevronRight,
  ShieldAlert,
  ThumbsUp,
  ThumbsDown,
  KeyRound,
  Banknote,
} from "lucide-react";

const ProviderDashboard = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const { user, login } = useContext(AuthContext);

  const [profile, setProfile] = useState({
    name: user?.name || "Driver",
    likes: 0,
    dislikes: 0,
    reviews: [],
    isApproved: false,
  });

  const [formData, setFormData] = useState({
    vehicleNumber: "",
    serviceType: "E-Rickshaw",
    phone: "",
  });

  const [routes, setRoutes] = useState([]);
  const [newRoute, setNewRoute] = useState({ from: "", to: "", price: "" });
  const [complaints, setComplaints] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (user.token) {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      fetchData(config);
    }
  }, [user.token]);

  const fetchData = (config) => {
    axios
      .get(`${API_URL}/api/bookings/complaints/my`, config)
      .then((res) => setComplaints(res.data));
    axios
      .get(`${API_URL}/api/bookings/my`, config)
      .then((res) => setBookings(res.data));
    axios
      .get(`${API_URL}/api/bookings/my-stats`, config)
      .then((res) => {
        setProfile(res.data);
        setRoutes(res.data.availableRoutes || []);
        setFormData({
          vehicleNumber: res.data.vehicleNumber || "",
          serviceType: res.data.serviceType || "E-Rickshaw",
          phone: res.data.phone || "",
        });
      })
      .catch((err) => console.error(err));
  };

  const handleVerifyOTP = async (bookingId) => {
    const otp = prompt(
      "🔑 Enter Customer OTP to Start Ride & Release Payment:"
    );
    if (!otp) return;

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(
        `${API_URL}/api/bookings/verify-otp`,
        { bookingId, otp },
        config
      );
      alert(data.message);
      fetchData(config);
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP. Try again.");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.put(
        `${API_URL}/api/bookings/profile`,
        formData,
        config
      );
      setProfile((prev) => ({ ...prev, ...data }));
      login(data);
      alert("✅ Profile Saved Successfully!");
    } catch (err) {
      alert("Update Failed");
    }
  };

  const handleAddRoute = async () => {
    if (!newRoute.from || !newRoute.to || !newRoute.price)
      return alert("Fill all details");
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(
        `${API_URL}/api/bookings/routes`,
        newRoute,
        config
      );
      setRoutes(data);
      setNewRoute({ from: "", to: "", price: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  const handleDeleteRoute = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.delete(
        `${API_URL}/api/bookings/routes/${id}`,
        config
      );
      setRoutes(data);
    } catch (err) {
      alert("Failed");
    }
  };

  const sortedBookings = bookings.sort(
    (a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)
  );

  // 👇 CALCULATE TOTAL EARNINGS
  const adminOwesMe = bookings
    .filter(
      (b) =>
        b.isPaid && b.paymentMethod === "Online" && b.status === "Completed"
    )
    .reduce((sum, b) => sum + b.amount, 0);

  const cashCollected = bookings
    .filter((b) => b.paymentMethod === "Cash" && b.status === "Completed")
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-stone-50 pt-28 pb-12 px-4 font-sans text-stone-800">
        <div className="max-w-7xl mx-auto">
          {/* HEADER */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-white p-8 mb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-60"></div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-stone-900 text-white flex items-center justify-center text-3xl font-serif font-bold shadow-lg">
                  {profile.name.charAt(0)}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
                    {profile.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    {profile.isApproved ? (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-green-200">
                        <BadgeCheck
                          size={14}
                          className="fill-green-600 text-white"
                        />{" "}
                        Verified Partner
                      </span>
                    ) : (
                      <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-amber-200">
                        <AlertTriangle size={14} /> Verification Pending
                      </span>
                    )}
                    <span className="text-sm text-stone-500 font-mono bg-stone-100 px-2 py-0.5 rounded">
                      {formData.vehicleNumber || "Vehicle N/A"}
                    </span>
                  </div>
                </div>
              </div>

              {/* EARNINGS SUMMARY CARDS */}
              <div className="flex gap-4 w-full md:w-auto">
                <div className="flex-1 md:flex-none bg-green-50 p-4 rounded-2xl border border-green-200 text-center min-w-[130px]">
                  <div className="flex items-center justify-center gap-2 text-green-600 mb-1">
                    <CreditCard size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Admin Owes You
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-green-700">
                    ₹{adminOwesMe}
                  </span>
                </div>
                <div className="flex-1 md:flex-none bg-amber-50 p-4 rounded-2xl border border-amber-200 text-center min-w-[130px]">
                  <div className="flex items-center justify-center gap-2 text-amber-600 mb-1">
                    <Banknote size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Cash Collected
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-amber-700">
                    ₹{cashCollected}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* SIDEBAR */}
            <div className="space-y-3 sticky top-32 h-fit">
              {[
                { id: "overview", label: "Dashboard", icon: TrendingUp },
                { id: "routes", label: "My Routes", icon: MapPin },
                { id: "profile", label: "Vehicle & Profile", icon: Car },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-6 py-4 rounded-2xl font-bold flex items-center gap-4 transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-stone-900 text-white shadow-xl shadow-stone-900/20 transform scale-105"
                      : "bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-800"
                  }`}
                >
                  <tab.icon
                    size={20}
                    className={activeTab === tab.id ? "text-amber-400" : ""}
                  />{" "}
                  {tab.label}{" "}
                  {activeTab === tab.id && (
                    <ChevronRight size={16} className="ml-auto opacity-50" />
                  )}
                </button>
              ))}
            </div>

            {/* CONTENT */}
            <div className="lg:col-span-3">
              {/* TAB 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="space-y-8 animate-fade-in">
                  <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
                    <div className="flex justify-between items-center mb-8">
                      <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                          <Navigation size={24} />
                        </div>{" "}
                        Your Bookings
                      </h2>
                      <span className="bg-stone-100 text-stone-600 text-xs font-bold px-3 py-1.5 rounded-full border border-stone-200">
                        {sortedBookings.length} Total
                      </span>
                    </div>
                    {sortedBookings.length > 0 ? (
                      <div className="space-y-4">
                        {sortedBookings.map((booking) => (
                          <div
                            key={booking._id}
                            className="bg-stone-50/50 hover:bg-white p-6 rounded-3xl border border-stone-200 hover:border-amber-200 transition-all duration-300 hover:shadow-lg group"
                          >
                            <div className="flex flex-col md:flex-row justify-between gap-6">
                              <div className="flex-1 space-y-4">
                                <div className="flex items-center justify-between md:justify-start gap-3">
                                  <h3 className="font-bold text-lg text-stone-900">
                                    {booking.visitor?.name || "Guest Visitor"}
                                  </h3>
                                  <span
                                    className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide border ${
                                      booking.status === "Completed"
                                        ? "bg-green-50 text-green-700 border-green-200"
                                        : "bg-orange-50 text-orange-700 border-orange-200"
                                    }`}
                                  >
                                    {booking.status || "Pending"}
                                  </span>
                                </div>
                                <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                                  <div className="flex items-center gap-2 text-stone-500">
                                    <Phone size={14} />{" "}
                                    {booking.visitor?.phone || "N/A"}
                                  </div>
                                  <div className="flex items-center gap-2 text-stone-900 font-bold">
                                    <CreditCard
                                      size={14}
                                      className="text-amber-600"
                                    />{" "}
                                    ₹{booking.amount}
                                    {booking.paymentMethod === "Online" ? (
                                      <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold uppercase ml-2 border border-green-200">
                                        Paid Online
                                      </span>
                                    ) : (
                                      <span className="text-[10px] bg-stone-200 text-stone-600 px-2 py-0.5 rounded font-bold uppercase ml-2 border border-stone-300">
                                        Collect Cash
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-stone-500">
                                    <Calendar size={14} /> Scheduled:{" "}
                                    {new Date(
                                      booking.date || booking.createdAt
                                    ).toLocaleDateString()}
                                  </div>
                                  <div className="flex items-center gap-2 text-stone-500 font-bold text-amber-700">
                                    <Clock size={14} /> Time:{" "}
                                    {new Date(
                                      booking.date || booking.createdAt
                                    ).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm pt-2">
                                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm">
                                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                                    <span className="font-medium">
                                      {booking.source || "Unknown"}
                                    </span>
                                  </div>
                                  <span className="text-stone-300">➝</span>
                                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm">
                                    <div className="w-2 h-2 bg-stone-900 rounded-full"></div>
                                    <span className="font-medium">
                                      {booking.destination || "Unknown"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="md:w-64 flex flex-col justify-center border-t md:border-t-0 md:border-l border-stone-200 md:pl-6 pt-6 md:pt-0">
                                {booking.status === "Completed" ? (
                                  <div className="text-center py-4 bg-green-50 rounded-xl border border-green-100">
                                    <p className="text-green-700 font-bold text-sm">
                                      Ride Completed ✅
                                    </p>
                                  </div>
                                ) : (
                                  <div className="space-y-3">
                                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider text-center">
                                      Action Required
                                    </p>
                                    <button
                                      onClick={() =>
                                        handleVerifyOTP(booking._id)
                                      }
                                      className="w-full bg-stone-900 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-black transition shadow-lg shadow-stone-900/10"
                                    >
                                      <KeyRound
                                        size={16}
                                        className="text-amber-400"
                                      />{" "}
                                      Start Ride (Enter OTP)
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-16 bg-stone-50 rounded-[2rem] border border-dashed border-stone-300">
                        <Navigation
                          className="mx-auto text-stone-300 mb-4"
                          size={48}
                        />
                        <p className="text-stone-500 font-medium text-lg">
                          No active bookings.
                        </p>
                        <p className="text-sm text-stone-400">
                          Wait for visitors to find you.
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
                    <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-6">
                      <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                        <Bell size={24} />
                      </div>{" "}
                      Inbox
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <ShieldAlert size={16} /> Official Reports
                        </h3>
                        {complaints.length === 0 ? (
                          <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-100">
                            <p className="text-sm text-stone-400">
                              Clean record! No complaints.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {complaints.map((c, i) => (
                              <div
                                key={i}
                                className="bg-red-50 p-4 rounded-2xl border border-red-100 flex items-start gap-3"
                              >
                                <Flag
                                  className="text-red-500 mt-1 shrink-0"
                                  size={16}
                                />
                                <div>
                                  <p className="text-red-800 font-bold text-sm">
                                    Issue Reported
                                  </p>
                                  <p className="text-red-600 text-sm mt-1">
                                    "{c.reason}"
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <User size={16} /> Recent Reviews
                        </h3>
                        <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar pr-2">
                          {profile.reviews && profile.reviews.length > 0 ? (
                            profile.reviews
                              .slice()
                              .reverse()
                              .map((r, i) => (
                                <div
                                  key={i}
                                  className="bg-stone-50 p-4 rounded-2xl border border-stone-200"
                                >
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="font-bold text-sm text-stone-800">
                                      {r.visitorName || "Visitor"}
                                    </span>
                                    <span className="text-[10px] text-stone-400 font-mono">
                                      {new Date(
                                        r.createdAt
                                      ).toLocaleDateString()}
                                    </span>
                                  </div>
                                  <p className="text-stone-600 text-sm italic">
                                    "{r.comment}"
                                  </p>
                                </div>
                              ))
                          ) : (
                            <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-100">
                              <p className="text-sm text-stone-400">
                                No reviews yet.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ROUTES */}
              {activeTab === "routes" && (
                <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
                  <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-8">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                      <MapPin size={24} />
                    </div>{" "}
                    Route Manager
                  </h2>
                  {profile.isApproved ? (
                    <>
                      <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 mb-8">
                        <h3 className="text-sm font-bold text-blue-800 uppercase mb-4">
                          Add New Route
                        </h3>
                        <div className="flex flex-col md:flex-row gap-3">
                          <input
                            placeholder="From (e.g. Mathura)"
                            className="flex-1 p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                            value={newRoute.from}
                            onChange={(e) =>
                              setNewRoute({ ...newRoute, from: e.target.value })
                            }
                          />
                          <input
                            placeholder="To (e.g. Vrindavan)"
                            className="flex-1 p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                            value={newRoute.to}
                            onChange={(e) =>
                              setNewRoute({ ...newRoute, to: e.target.value })
                            }
                          />
                          <div className="relative w-full md:w-32">
                            <span className="absolute left-3 top-3 text-stone-400 text-sm">
                              ₹
                            </span>
                            <input
                              type="number"
                              placeholder="Price"
                              className="w-full p-3 pl-6 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                              value={newRoute.price}
                              onChange={(e) =>
                                setNewRoute({
                                  ...newRoute,
                                  price: e.target.value,
                                })
                              }
                            />
                          </div>
                          <button
                            onClick={handleAddRoute}
                            className="bg-stone-900 text-white p-3 rounded-xl hover:bg-black transition shadow-lg flex items-center justify-center gap-2"
                          >
                            <Plus size={20} />{" "}
                            <span className="md:hidden">Add</span>
                          </button>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {routes.map((r, i) => (
                          <div
                            key={i}
                            className="flex justify-between items-center p-5 bg-white border border-stone-200 rounded-2xl hover:shadow-md transition-all group"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-2 h-2 rounded-full bg-stone-300 group-hover:bg-blue-500 transition-colors"></div>
                              <span className="font-bold text-stone-800">
                                {r.from}{" "}
                                <span className="text-stone-300 mx-2">➝</span>{" "}
                                {r.to}
                              </span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="bg-stone-100 text-stone-700 text-sm font-bold px-3 py-1 rounded-lg border border-stone-200">
                                ₹{r.price}
                              </span>
                              <button
                                onClick={() => handleDeleteRoute(r._id)}
                                className="text-stone-400 hover:text-red-500 transition p-2 hover:bg-red-50 rounded-lg"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        ))}
                        {routes.length === 0 && (
                          <p className="text-center text-stone-400 py-8 italic">
                            No routes added yet.
                          </p>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-16 bg-amber-50 rounded-[2rem] border border-amber-200 border-dashed">
                      <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                        <AlertTriangle size={32} />
                      </div>
                      <h3 className="font-bold text-amber-900 text-lg">
                        Account Verification Pending
                      </h3>
                      <p className="text-amber-700/80 max-w-sm mx-auto mt-2">
                        You can manage your routes once the administrator
                        approves your profile details.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: PROFILE */}
              {activeTab === "profile" && (
                <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white animate-fade-in">
                  <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-8">
                    <div className="p-2 bg-stone-100 text-stone-700 rounded-xl">
                      <Car size={24} />
                    </div>{" "}
                    Vehicle & Contact Info
                  </h2>
                  {profile.isApproved && (
                    <div className="mb-8 bg-blue-50 border border-blue-100 text-blue-800 text-sm font-medium p-4 rounded-2xl flex items-center gap-3">
                      <Lock size={18} className="shrink-0" />{" "}
                      <div>
                        <span className="font-bold block">Profile Locked</span>
                        Your vehicle details are verified. Contact admin to
                        update them.
                      </div>
                    </div>
                  )}
                  <div className="space-y-6 max-w-lg">
                    <div>
                      <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
                        Service Type
                      </label>
                      <div className="relative">
                        <select
                          disabled={profile.isApproved}
                          className={`w-full p-4 rounded-xl border appearance-none ${
                            profile.isApproved
                              ? "bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed"
                              : "bg-white border-stone-300 text-stone-900 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                          }`}
                          value={formData.serviceType}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              serviceType: e.target.value,
                            })
                          }
                        >
                          <option>E-Rickshaw</option>
                          <option>Auto Rickshaw</option>
                          <option>Taxi</option>
                          <option>SUV</option>
                        </select>
                        <ChevronRight
                          className="absolute right-4 top-4 text-stone-400 rotate-90 pointer-events-none"
                          size={16}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
                        Vehicle Number
                      </label>
                      <input
                        disabled={profile.isApproved}
                        className={`w-full p-4 rounded-xl border ${
                          profile.isApproved
                            ? "bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed"
                            : "bg-white border-stone-300 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                        }`}
                        placeholder="UP-85-AB-1234"
                        value={formData.vehicleNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            vehicleNumber: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-stone-500 uppercase ml-1 mb-1.5 block">
                        Phone Number
                      </label>
                      <input
                        className="w-full p-4 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                    <button
                      onClick={handleUpdateProfile}
                      className="w-full bg-stone-900 text-white p-4 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-black transition shadow-xl shadow-stone-900/10 mt-4"
                    >
                      <Save size={18} /> Save Changes
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default ProviderDashboard;