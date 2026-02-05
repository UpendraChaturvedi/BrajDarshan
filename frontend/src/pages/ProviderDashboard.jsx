// // // import React, { useState, useContext, useEffect } from "react";
// // // import axios from "axios";
// // // import Navbar from "../components/Navbar";
// // // import AuthContext from "../context/AuthContext";
// // // import ShareLocationButton from "../components/ShareLocationButton";
// // // import {
// // //   Save,
// // //   User,
// // //   MapPin,
// // //   Trash2,
// // //   Plus,
// // //   AlertTriangle,
// // //   BadgeCheck,
// // //   Flag,
// // //   Bell,
// // //   Car,
// // //   TrendingUp,
// // //   Lock,
// // //   Navigation,
// // //   Calendar,
// // //   Phone,
// // //   CreditCard,
// // //   Clock, // 👈 Imported Clock
// // // } from "lucide-react";

// // // const ProviderDashboard = () => {
// // //   const API_URL = import.meta.env.VITE_API_URL;
// // //   const { user, login } = useContext(AuthContext);

// // //   const [profile, setProfile] = useState({
// // //     name: user?.name || "Driver",
// // //     likes: 0,
// // //     dislikes: 0,
// // //     reviews: [],
// // //     isApproved: false,
// // //   });

// // //   const [formData, setFormData] = useState({
// // //     vehicleNumber: "",
// // //     serviceType: "E-Rickshaw",
// // //     phone: "",
// // //   });

// // //   const [routes, setRoutes] = useState([]);
// // //   const [newRoute, setNewRoute] = useState({ from: "", to: "", price: "" });
// // //   const [complaints, setComplaints] = useState([]);
// // //   const [bookings, setBookings] = useState([]);
// // //   const [activeTab, setActiveTab] = useState("overview");

// // //   // Fetch Fresh Data
// // //   useEffect(() => {
// // //     if (user.token) {
// // //       const config = { headers: { Authorization: `Bearer ${user.token}` } };

// // //       axios
// // //         .get(`${API_URL}/api/bookings/complaints/my`, config)
// // //         .then((res) => setComplaints(res.data));

// // //       axios
// // //         .get(`${API_URL}/api/bookings/my`, config)
// // //         .then((res) => setBookings(res.data));

// // //       axios
// // //         .get(`${API_URL}/api/bookings/my-stats`, config)
// // //         .then((res) => {
// // //           setProfile(res.data);
// // //           setRoutes(res.data.availableRoutes || []);
// // //           setFormData({
// // //             vehicleNumber: res.data.vehicleNumber || "",
// // //             serviceType: res.data.serviceType || "E-Rickshaw",
// // //             phone: res.data.phone || "",
// // //           });
// // //         })
// // //         .catch((err) => console.error(err));
// // //     }
// // //   }, [user.token]);

// // //   const handleUpdateProfile = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // //       const { data } = await axios.put(
// // //         `${API_URL}/api/bookings/profile`,
// // //         formData,
// // //         config
// // //       );
// // //       setProfile((prev) => ({ ...prev, ...data }));
// // //       login(data);
// // //       alert("✅ Profile Saved Successfully!");
// // //     } catch (err) {
// // //       alert("Update Failed");
// // //     }
// // //   };

// // //   const handleAddRoute = async () => {
// // //     if (!newRoute.from || !newRoute.to || !newRoute.price)
// // //       return alert("Fill all details");
// // //     try {
// // //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // //       const { data } = await axios.post(
// // //         `${API_URL}/api/bookings/routes`,
// // //         newRoute,
// // //         config
// // //       );
// // //       setRoutes(data);
// // //       setNewRoute({ from: "", to: "", price: "" });
// // //     } catch (err) {
// // //       alert(err.response?.data?.message || "Failed");
// // //     }
// // //   };

// // //   const handleDeleteRoute = async (id) => {
// // //     try {
// // //       const config = { headers: { Authorization: `Bearer ${user.token}` } };
// // //       const { data } = await axios.delete(
// // //         `${API_URL}/api/bookings/routes/${id}`,
// // //         config
// // //       );
// // //       setRoutes(data);
// // //     } catch (err) {
// // //       alert("Failed");
// // //     }
// // //   };

// // //   // Sort Bookings: Newest First
// // //   const sortedBookings = bookings.sort(
// // //     (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
// // //   );

// // //   return (
// // //     <>
// // //       <Navbar />
// // //       <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
// // //         <div className="max-w-6xl mx-auto">
// // //           {/* Header */}
// // //           <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
// // //             <div>
// // //               <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
// // //                 Hello, {profile.name} 👋
// // //               </h1>
// // //               <p className="text-gray-500 mt-2 flex items-center gap-2">
// // //                 {profile.isApproved ? (
// // //                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
// // //                     <BadgeCheck size={14} /> Verified Driver
// // //                   </span>
// // //                 ) : (
// // //                   <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
// // //                     <AlertTriangle size={14} /> Approval Pending
// // //                   </span>
// // //                 )}
// // //                 <span className="text-sm text-gray-400">
// // //                   • {formData.vehicleNumber || "No Vehicle No."}
// // //                 </span>
// // //               </p>
// // //             </div>
// // //             <div className="flex gap-4">
// // //               <div className="bg-blue-50 p-4 rounded-2xl min-w-[100px] text-center border border-blue-100">
// // //                 <span className="block text-2xl font-bold text-blue-700">
// // //                   {profile.likes}
// // //                 </span>
// // //                 <span className="text-xs text-blue-500 font-bold uppercase">
// // //                   Satisfied
// // //                 </span>
// // //               </div>
// // //               <div className="bg-red-50 p-4 rounded-2xl min-w-[100px] text-center border border-red-100">
// // //                 <span className="block text-2xl font-bold text-red-700">
// // //                   {profile.dislikes}
// // //                 </span>
// // //                 <span className="text-xs text-red-500 font-bold uppercase">
// // //                   Unsatisfied
// // //                 </span>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div className="grid lg:grid-cols-4 gap-8">
// // //             {/* Sidebar */}
// // //             <div className="space-y-2">
// // //               {["overview", "routes", "profile"].map((tab) => (
// // //                 <button
// // //                   key={tab}
// // //                   onClick={() => setActiveTab(tab)}
// // //                   className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center gap-3 transition-all capitalize ${
// // //                     activeTab === tab
// // //                       ? "bg-black text-white shadow-lg"
// // //                       : "bg-white text-gray-500 hover:bg-gray-100"
// // //                   }`}
// // //                 >
// // //                   {tab === "overview" && <TrendingUp size={20} />}
// // //                   {tab === "routes" && <MapPin size={20} />}
// // //                   {tab === "profile" && <Car size={20} />}
// // //                   {tab}
// // //                 </button>
// // //               ))}
// // //             </div>

// // //             {/* Content */}
// // //             <div className="lg:col-span-3">
// // //               {/* TAB 1: OVERVIEW */}
// // //               {activeTab === "overview" && (
// // //                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
// // //                   {/* 👇 ALL BOOKINGS LIST */}
// // //                   <div className="mb-10">
// // //                     <div className="flex justify-between items-center mb-4">
// // //                       <h2 className="text-xl font-bold flex items-center gap-2">
// // //                         <Navigation className="text-blue-600" /> All Bookings
// // //                       </h2>
// // //                       <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
// // //                         {sortedBookings.length} Total
// // //                       </span>
// // //                     </div>

// // //                     {sortedBookings.length > 0 ? (
// // //                       <div className="grid gap-4">
// // //                         {sortedBookings.map((booking) => (
// // //                           <div
// // //                             key={booking._id}
// // //                             className={`p-5 rounded-2xl border-2 transition shadow-sm ${
// // //                               booking.status === "Confirmed"
// // //                                 ? "bg-white border-blue-100 hover:border-blue-300"
// // //                                 : "bg-gray-50 border-gray-100"
// // //                             }`}
// // //                           >
// // //                             <div className="flex flex-col md:flex-row justify-between gap-4">
// // //                               {/* Booking Info */}
// // //                               <div className="space-y-3 flex-1">
// // //                                 <div className="flex items-center gap-2">
// // //                                   <h3 className="font-bold text-lg text-gray-900">
// // //                                     {booking.visitor?.name || "Guest Visitor"}
// // //                                   </h3>
// // //                                   <span
// // //                                     className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
// // //                                       booking.status === "Confirmed"
// // //                                         ? "bg-green-100 text-green-700"
// // //                                         : "bg-red-100 text-red-700"
// // //                                     }`}
// // //                                   >
// // //                                     {booking.status}
// // //                                   </span>
// // //                                 </div>

// // //                                 <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-600">
// // //                                   {/* Phone */}
// // //                                   <span className="flex items-center gap-1">
// // //                                     <Phone
// // //                                       size={14}
// // //                                       className="text-gray-400"
// // //                                     />
// // //                                     {booking.visitor?.phone || "N/A"}
// // //                                   </span>
// // //                                   {/* Price */}
// // //                                   <span className="flex items-center gap-1 font-bold text-green-700">
// // //                                     <CreditCard size={14} /> ₹{booking.amount}
// // //                                   </span>

// // //                                   {/* 👇 DATE & TIME DISPLAY */}
// // //                                   <span className="flex items-center gap-1">
// // //                                     <Calendar
// // //                                       size={14}
// // //                                       className="text-gray-400"
// // //                                     />
// // //                                     {/* Fallback to createdAt if date is missing */}
// // //                                     {new Date(
// // //                                       booking.date || booking.createdAt
// // //                                     ).toLocaleDateString()}
// // //                                   </span>
// // //                                   <span className="flex items-center gap-1">
// // //                                     <Clock
// // //                                       size={14}
// // //                                       className="text-gray-400"
// // //                                     />
// // //                                     {/* Display Time */}
// // //                                     {new Date(
// // //                                       booking.date || booking.createdAt
// // //                                     ).toLocaleTimeString([], {
// // //                                       hour: "2-digit",
// // //                                       minute: "2-digit",
// // //                                     })}
// // //                                   </span>
// // //                                 </div>

// // //                                 <div className="flex items-center gap-2 text-sm mt-1">
// // //                                   <span className="font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
// // //                                     <MapPin size={12} />
// // //                                     {/* 👇 Check if data exists, otherwise show fallback */}
// // //                                     {booking.source || "Unknown Source"}
// // //                                   </span>
// // //                                   <span className="text-gray-400">➝</span>
// // //                                   <span className="font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
// // //                                     <MapPin size={12} />
// // //                                     {/* 👇 Check if data exists, otherwise show fallback */}
// // //                                     {booking.destination || "Unknown Dest"}
// // //                                   </span>
// // //                                 </div>
// // //                               </div>

// // //                               {/* Action Buttons */}
// // //                               <div className="md:w-56 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100 md:pl-4 pt-4 md:pt-0">
// // //                                 {booking.status === "Confirmed" ? (
// // //                                   <>
// // //                                     <p className="text-xs text-center text-gray-400 mb-2">
// // //                                       Live Tracking Controls
// // //                                     </p>
// // //                                     <ShareLocationButton
// // //                                       bookingId={booking._id}
// // //                                     />
// // //                                   </>
// // //                                 ) : (
// // //                                   <div className="text-center text-gray-400 text-sm italic">
// // //                                     Booking Cancelled
// // //                                   </div>
// // //                                 )}
// // //                               </div>
// // //                             </div>
// // //                           </div>
// // //                         ))}
// // //                       </div>
// // //                     ) : (
// // //                       <div className="text-center p-8 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
// // //                         <Navigation
// // //                           className="mx-auto text-gray-300 mb-2"
// // //                           size={32}
// // //                         />
// // //                         <p className="text-gray-500 font-medium">
// // //                           No bookings yet.
// // //                         </p>
// // //                         <p className="text-xs text-gray-400">
// // //                           Wait for visitors to book your service.
// // //                         </p>
// // //                       </div>
// // //                     )}
// // //                   </div>

// // //                   <hr className="border-gray-100 my-8" />

// // //                   <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
// // //                     <Bell className="text-orange-500" /> Inbox
// // //                   </h2>

// // //                   {/* Complaints */}
// // //                   <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">
// // //                     Official Reports
// // //                   </h3>
// // //                   {complaints.length === 0 ? (
// // //                     <p className="text-sm text-gray-400 bg-gray-50 p-3 rounded-xl text-center mb-6">
// // //                       No complaints.
// // //                     </p>
// // //                   ) : (
// // //                     <div className="space-y-3 mb-6">
// // //                       {complaints.map((c, i) => (
// // //                         <div
// // //                           key={i}
// // //                           className="bg-red-50 p-4 rounded-xl border border-red-100"
// // //                         >
// // //                           <div className="text-red-800 font-bold text-sm flex gap-2">
// // //                             <Flag size={16} /> Reported Issue
// // //                           </div>
// // //                           <p className="text-red-600 text-sm mt-1">
// // //                             "{c.reason}"
// // //                           </p>
// // //                         </div>
// // //                       ))}
// // //                     </div>
// // //                   )}

// // //                   {/* Reviews */}
// // //                   <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">
// // //                     Recent Reviews
// // //                   </h3>
// // //                   <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
// // //                     {profile.reviews && profile.reviews.length > 0 ? (
// // //                       profile.reviews
// // //                         .slice()
// // //                         .reverse()
// // //                         .map((r, i) => (
// // //                           <div
// // //                             key={i}
// // //                             className="bg-gray-50 p-4 rounded-xl border border-gray-200"
// // //                           >
// // //                             <div className="flex justify-between items-center mb-1">
// // //                               <span className="font-bold text-sm flex items-center gap-2">
// // //                                 <User size={14} /> {r.visitorName || "Visitor"}
// // //                               </span>
// // //                               <span className="text-[10px] text-gray-400">
// // //                                 {new Date(r.createdAt).toLocaleDateString()}
// // //                               </span>
// // //                             </div>
// // //                             <p className="text-gray-600 text-sm italic">
// // //                               "{r.comment}"
// // //                             </p>
// // //                           </div>
// // //                         ))
// // //                     ) : (
// // //                       <p className="text-sm text-gray-400 bg-gray-50 p-3 rounded-xl text-center">
// // //                         No reviews yet.
// // //                       </p>
// // //                     )}
// // //                   </div>
// // //                 </div>
// // //               )}

// // //               {/* TAB 2: ROUTES */}
// // //               {activeTab === "routes" && (
// // //                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
// // //                   <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
// // //                     <MapPin className="text-blue-600" /> Route Manager
// // //                   </h2>
// // //                   {profile.isApproved ? (
// // //                     <>
// // //                       <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 mb-6 flex gap-2">
// // //                         <input
// // //                           placeholder="From"
// // //                           className="flex-1 p-2 rounded border text-sm"
// // //                           value={newRoute.from}
// // //                           onChange={(e) =>
// // //                             setNewRoute({ ...newRoute, from: e.target.value })
// // //                           }
// // //                         />
// // //                         <input
// // //                           placeholder="To"
// // //                           className="flex-1 p-2 rounded border text-sm"
// // //                           value={newRoute.to}
// // //                           onChange={(e) =>
// // //                             setNewRoute({ ...newRoute, to: e.target.value })
// // //                           }
// // //                         />
// // //                         <input
// // //                           type="number"
// // //                           placeholder="₹"
// // //                           className="w-20 p-2 rounded border text-sm"
// // //                           value={newRoute.price}
// // //                           onChange={(e) =>
// // //                             setNewRoute({ ...newRoute, price: e.target.value })
// // //                           }
// // //                         />
// // //                         <button
// // //                           onClick={handleAddRoute}
// // //                           className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
// // //                         >
// // //                           <Plus />
// // //                         </button>
// // //                       </div>
// // //                       <div className="space-y-2">
// // //                         {routes.map((r, i) => (
// // //                           <div
// // //                             key={i}
// // //                             className="flex justify-between items-center p-3 border rounded-xl hover:bg-gray-50"
// // //                           >
// // //                             <span className="font-bold text-sm text-gray-700">
// // //                               {r.from} ➝ {r.to}
// // //                             </span>
// // //                             <div className="flex items-center gap-3">
// // //                               <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
// // //                                 ₹{r.price}
// // //                               </span>
// // //                               <button
// // //                                 onClick={() => handleDeleteRoute(r._id)}
// // //                                 className="text-red-400 hover:text-red-600"
// // //                               >
// // //                                 <Trash2 size={16} />
// // //                               </button>
// // //                             </div>
// // //                           </div>
// // //                         ))}
// // //                         {routes.length === 0 && (
// // //                           <p className="text-center text-gray-400 py-4">
// // //                             No routes added.
// // //                           </p>
// // //                         )}
// // //                       </div>
// // //                     </>
// // //                   ) : (
// // //                     <div className="text-center py-12 bg-yellow-50 rounded-2xl border border-yellow-200 border-dashed">
// // //                       <AlertTriangle
// // //                         size={48}
// // //                         className="text-yellow-500 mx-auto mb-3"
// // //                       />
// // //                       <h3 className="font-bold text-yellow-800">
// // //                         Account Pending
// // //                       </h3>
// // //                       <p className="text-sm text-yellow-600">
// // //                         Admin approval is required to add routes.
// // //                       </p>
// // //                     </div>
// // //                   )}
// // //                 </div>
// // //               )}

// // //               {/* TAB 3: PROFILE */}
// // //               {activeTab === "profile" && (
// // //                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
// // //                   <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
// // //                     <Car className="text-black" /> Vehicle Info
// // //                   </h2>

// // //                   {profile.isApproved && (
// // //                     <div className="mb-4 bg-blue-50 text-blue-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
// // //                       <Lock size={14} /> Vehicle details are locked because you
// // //                       are verified. Contact Admin to change.
// // //                     </div>
// // //                   )}

// // //                   <div className="space-y-4 max-w-md">
// // //                     <div>
// // //                       <label className="text-xs font-bold text-gray-500 uppercase">
// // //                         Service Type
// // //                       </label>
// // //                       <select
// // //                         disabled={profile.isApproved}
// // //                         className={`w-full p-3 rounded-xl border ${
// // //                           profile.isApproved
// // //                             ? "bg-gray-100 text-gray-500 cursor-not-allowed"
// // //                             : "bg-gray-50"
// // //                         }`}
// // //                         value={formData.serviceType}
// // //                         onChange={(e) =>
// // //                           setFormData({
// // //                             ...formData,
// // //                             serviceType: e.target.value,
// // //                           })
// // //                         }
// // //                       >
// // //                         <option>E-Rickshaw</option>
// // //                         <option>Auto Rickshaw</option>
// // //                         <option>Taxi</option>
// // //                         <option>SUV</option>
// // //                       </select>
// // //                     </div>

// // //                     <div>
// // //                       <label className="text-xs font-bold text-gray-500 uppercase">
// // //                         Vehicle Number
// // //                       </label>
// // //                       <input
// // //                         disabled={profile.isApproved}
// // //                         className={`w-full p-3 rounded-xl border ${
// // //                           profile.isApproved
// // //                             ? "bg-gray-100 text-gray-500 cursor-not-allowed"
// // //                             : "bg-gray-50"
// // //                         }`}
// // //                         placeholder="UP-85-AB-1234"
// // //                         value={formData.vehicleNumber}
// // //                         onChange={(e) =>
// // //                           setFormData({
// // //                             ...formData,
// // //                             vehicleNumber: e.target.value,
// // //                           })
// // //                         }
// // //                       />
// // //                     </div>

// // //                     <div>
// // //                       <label className="text-xs font-bold text-gray-500 uppercase">
// // //                         Phone Number
// // //                       </label>
// // //                       <input
// // //                         className="w-full p-3 rounded-xl border bg-gray-50"
// // //                         placeholder="Phone (Editable)"
// // //                         value={formData.phone}
// // //                         onChange={(e) =>
// // //                           setFormData({ ...formData, phone: e.target.value })
// // //                         }
// // //                       />
// // //                     </div>

// // //                     <button
// // //                       onClick={handleUpdateProfile}
// // //                       className="w-full bg-black text-white p-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-gray-800 transition"
// // //                     >
// // //                       <Save size={18} /> Save Changes
// // //                     </button>
// // //                   </div>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // };
// // // export default ProviderDashboard;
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

// //   // Fetch Fresh Data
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

// //   // Sort Bookings: Newest First (Safe Sort)
// //   const sortedBookings = bookings.sort((a, b) => {
// //     const dateA = new Date(a.date || a.createdAt);
// //     const dateB = new Date(b.date || b.createdAt);
// //     return dateB - dateA;
// //   });

// //   return (
// //     <>
// //       <Navbar />
// //       <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
// //         <div className="max-w-6xl mx-auto">
// //           {/* Header */}
// //           <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
// //             <div>
// //               <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
// //                 Hello, {profile.name} 👋
// //               </h1>
// //               <p className="text-gray-500 mt-2 flex items-center gap-2">
// //                 {profile.isApproved ? (
// //                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
// //                     <BadgeCheck size={14} /> Verified Driver
// //                   </span>
// //                 ) : (
// //                   <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
// //                     <AlertTriangle size={14} /> Approval Pending
// //                   </span>
// //                 )}
// //                 <span className="text-sm text-gray-400">
// //                   • {formData.vehicleNumber || "No Vehicle No."}
// //                 </span>
// //               </p>
// //             </div>
// //             <div className="flex gap-4">
// //               <div className="bg-blue-50 p-4 rounded-2xl min-w-[100px] text-center border border-blue-100">
// //                 <span className="block text-2xl font-bold text-blue-700">
// //                   {profile.likes}
// //                 </span>
// //                 <span className="text-xs text-blue-500 font-bold uppercase">
// //                   Satisfied
// //                 </span>
// //               </div>
// //               <div className="bg-red-50 p-4 rounded-2xl min-w-[100px] text-center border border-red-100">
// //                 <span className="block text-2xl font-bold text-red-700">
// //                   {profile.dislikes}
// //                 </span>
// //                 <span className="text-xs text-red-500 font-bold uppercase">
// //                   Unsatisfied
// //                 </span>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="grid lg:grid-cols-4 gap-8">
// //             {/* Sidebar */}
// //             <div className="space-y-2">
// //               {["overview", "routes", "profile"].map((tab) => (
// //                 <button
// //                   key={tab}
// //                   onClick={() => setActiveTab(tab)}
// //                   className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center gap-3 transition-all capitalize ${
// //                     activeTab === tab
// //                       ? "bg-black text-white shadow-lg"
// //                       : "bg-white text-gray-500 hover:bg-gray-100"
// //                   }`}
// //                 >
// //                   {tab === "overview" && <TrendingUp size={20} />}
// //                   {tab === "routes" && <MapPin size={20} />}
// //                   {tab === "profile" && <Car size={20} />}
// //                   {tab}
// //                 </button>
// //               ))}
// //             </div>

// //             {/* Content */}
// //             <div className="lg:col-span-3">
// //               {/* TAB 1: OVERVIEW */}
// //               {activeTab === "overview" && (
// //                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
// //                   {/* 👇 ALL BOOKINGS LIST */}
// //                   <div className="mb-10">
// //                     <div className="flex justify-between items-center mb-4">
// //                       <h2 className="text-xl font-bold flex items-center gap-2">
// //                         <Navigation className="text-blue-600" /> Your Bookings
// //                       </h2>
// //                       <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
// //                         {sortedBookings.length} Total
// //                       </span>
// //                     </div>

// //                     {sortedBookings.length > 0 ? (
// //                       <div className="grid gap-4">
// //                         {sortedBookings.map((booking) => (
// //                           <div
// //                             key={booking._id}
// //                             className={`p-5 rounded-2xl border-2 transition shadow-sm ${
// //                               booking.status === "Confirmed"
// //                                 ? "bg-white border-blue-100 hover:border-blue-300"
// //                                 : "bg-gray-50 border-gray-100"
// //                             }`}
// //                           >
// //                             <div className="flex flex-col md:flex-row justify-between gap-4">
// //                               {/* Booking Info */}
// //                               <div className="space-y-3 flex-1">
// //                                 <div className="flex items-center gap-2">
// //                                   <h3 className="font-bold text-lg text-gray-900">
// //                                     {booking.visitor?.name || "Guest Visitor"}
// //                                   </h3>
// //                                   <span
// //                                     className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
// //                                       booking.status === "Confirmed"
// //                                         ? "bg-green-100 text-green-700"
// //                                         : "bg-red-100 text-red-700"
// //                                     }`}
// //                                   >
// //                                     {booking.status}
// //                                   </span>
// //                                 </div>

// //                                 <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-600">
// //                                   {/* Phone */}
// //                                   <span className="flex items-center gap-1">
// //                                     <Phone
// //                                       size={14}
// //                                       className="text-gray-400"
// //                                     />
// //                                     {booking.visitor?.phone || "N/A"}
// //                                   </span>
// //                                   {/* Price */}
// //                                   <span className="flex items-center gap-1 font-bold text-green-700">
// //                                     <CreditCard size={14} /> ₹{booking.amount}
// //                                   </span>

// //                                   {/* Date */}
// //                                   <span className="flex items-center gap-1">
// //                                     <Calendar
// //                                       size={14}
// //                                       className="text-gray-400"
// //                                     />
// //                                     {new Date(
// //                                       booking.date || booking.createdAt
// //                                     ).toLocaleDateString()}
// //                                   </span>

// //                                   {/* Time */}
// //                                   <span className="flex items-center gap-1">
// //                                     <Clock
// //                                       size={14}
// //                                       className="text-gray-400"
// //                                     />
// //                                     {new Date(
// //                                       booking.date || booking.createdAt
// //                                     ).toLocaleTimeString([], {
// //                                       hour: "2-digit",
// //                                       minute: "2-digit",
// //                                     })}
// //                                   </span>
// //                                 </div>

// //                                 <div className="flex items-center gap-2 text-sm mt-1">
// //                                   <span className="font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
// //                                     <MapPin size={12} />{" "}
// //                                     {booking.source || "Unknown"}
// //                                   </span>
// //                                   <span className="text-gray-400">➝</span>
// //                                   <span className="font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
// //                                     <MapPin size={12} />{" "}
// //                                     {booking.destination || "Unknown"}
// //                                   </span>
// //                                 </div>
// //                               </div>

// //                               {/* Action Buttons */}
// //                               <div className="md:w-56 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100 md:pl-4 pt-4 md:pt-0">
// //                                 {booking.status === "Confirmed" ? (
// //                                   <>
// //                                     <p className="text-xs text-center text-gray-400 mb-2">
// //                                       Live Tracking Controls
// //                                     </p>
// //                                     <ShareLocationButton
// //                                       bookingId={booking._id}
// //                                     />
// //                                   </>
// //                                 ) : (
// //                                   <div className="text-center text-gray-400 text-sm italic">
// //                                     Booking Cancelled
// //                                   </div>
// //                                 )}
// //                               </div>
// //                             </div>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     ) : (
// //                       <div className="text-center p-8 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
// //                         <Navigation
// //                           className="mx-auto text-gray-300 mb-2"
// //                           size={32}
// //                         />
// //                         <p className="text-gray-500 font-medium">
// //                           No bookings found.
// //                         </p>
// //                       </div>
// //                     )}
// //                   </div>

// //                   <hr className="border-gray-100 my-8" />

// //                   {/* Complaints & Reviews Logic Remains Same... */}
// //                   <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
// //                     <Bell className="text-orange-500" /> Inbox
// //                   </h2>
// //                   <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">
// //                     Official Reports
// //                   </h3>
// //                   {complaints.length === 0 ? (
// //                     <p className="text-sm text-gray-400 bg-gray-50 p-3 rounded-xl text-center mb-6">
// //                       No complaints.
// //                     </p>
// //                   ) : (
// //                     <div className="space-y-3 mb-6">
// //                       {complaints.map((c, i) => (
// //                         <div
// //                           key={i}
// //                           className="bg-red-50 p-4 rounded-xl border border-red-100"
// //                         >
// //                           <div className="text-red-800 font-bold text-sm flex gap-2">
// //                             <Flag size={16} /> Reported Issue
// //                           </div>
// //                           <p className="text-red-600 text-sm mt-1">
// //                             "{c.reason}"
// //                           </p>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   )}

// //                   <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">
// //                     Recent Reviews
// //                   </h3>
// //                   <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
// //                     {profile.reviews && profile.reviews.length > 0 ? (
// //                       profile.reviews
// //                         .slice()
// //                         .reverse()
// //                         .map((r, i) => (
// //                           <div
// //                             key={i}
// //                             className="bg-gray-50 p-4 rounded-xl border border-gray-200"
// //                           >
// //                             <div className="flex justify-between items-center mb-1">
// //                               <span className="font-bold text-sm flex items-center gap-2">
// //                                 <User size={14} /> {r.visitorName || "Visitor"}
// //                               </span>
// //                               <span className="text-[10px] text-gray-400">
// //                                 {new Date(r.createdAt).toLocaleDateString()}
// //                               </span>
// //                             </div>
// //                             <p className="text-gray-600 text-sm italic">
// //                               "{r.comment}"
// //                             </p>
// //                           </div>
// //                         ))
// //                     ) : (
// //                       <p className="text-sm text-gray-400 bg-gray-50 p-3 rounded-xl text-center">
// //                         No reviews yet.
// //                       </p>
// //                     )}
// //                   </div>
// //                 </div>
// //               )}

// //               {/* TAB 2: ROUTES */}
// //               {activeTab === "routes" && (
// //                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
// //                   <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
// //                     <MapPin className="text-blue-600" /> Route Manager
// //                   </h2>
// //                   {profile.isApproved ? (
// //                     <>
// //                       <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 mb-6 flex gap-2">
// //                         <input
// //                           placeholder="From"
// //                           className="flex-1 p-2 rounded border text-sm"
// //                           value={newRoute.from}
// //                           onChange={(e) =>
// //                             setNewRoute({ ...newRoute, from: e.target.value })
// //                           }
// //                         />
// //                         <input
// //                           placeholder="To"
// //                           className="flex-1 p-2 rounded border text-sm"
// //                           value={newRoute.to}
// //                           onChange={(e) =>
// //                             setNewRoute({ ...newRoute, to: e.target.value })
// //                           }
// //                         />
// //                         <input
// //                           type="number"
// //                           placeholder="₹"
// //                           className="w-20 p-2 rounded border text-sm"
// //                           value={newRoute.price}
// //                           onChange={(e) =>
// //                             setNewRoute({ ...newRoute, price: e.target.value })
// //                           }
// //                         />
// //                         <button
// //                           onClick={handleAddRoute}
// //                           className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
// //                         >
// //                           <Plus />
// //                         </button>
// //                       </div>
// //                       <div className="space-y-2">
// //                         {routes.map((r, i) => (
// //                           <div
// //                             key={i}
// //                             className="flex justify-between items-center p-3 border rounded-xl hover:bg-gray-50"
// //                           >
// //                             <span className="font-bold text-sm text-gray-700">
// //                               {r.from} ➝ {r.to}
// //                             </span>
// //                             <div className="flex items-center gap-3">
// //                               <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
// //                                 ₹{r.price}
// //                               </span>
// //                               <button
// //                                 onClick={() => handleDeleteRoute(r._id)}
// //                                 className="text-red-400 hover:text-red-600"
// //                               >
// //                                 <Trash2 size={16} />
// //                               </button>
// //                             </div>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     </>
// //                   ) : (
// //                     <div className="text-center py-12 bg-yellow-50 rounded-2xl border border-yellow-200 border-dashed">
// //                       <AlertTriangle
// //                         size={48}
// //                         className="text-yellow-500 mx-auto mb-3"
// //                       />
// //                       <h3 className="font-bold text-yellow-800">
// //                         Account Pending
// //                       </h3>
// //                       <p className="text-sm text-yellow-600">
// //                         Admin approval is required to add routes.
// //                       </p>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}

// //               {/* TAB 3: PROFILE */}
// //               {activeTab === "profile" && (
// //                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
// //                   <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
// //                     <Car className="text-black" /> Vehicle Info
// //                   </h2>
// //                   {profile.isApproved && (
// //                     <div className="mb-4 bg-blue-50 text-blue-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
// //                       <Lock size={14} /> Vehicle details are locked.
// //                     </div>
// //                   )}
// //                   <div className="space-y-4 max-w-md">
// //                     <div>
// //                       <label className="text-xs font-bold text-gray-500 uppercase">
// //                         Service Type
// //                       </label>
// //                       <select
// //                         disabled={profile.isApproved}
// //                         className="w-full p-3 rounded-xl border bg-gray-50"
// //                         value={formData.serviceType}
// //                         onChange={(e) =>
// //                           setFormData({
// //                             ...formData,
// //                             serviceType: e.target.value,
// //                           })
// //                         }
// //                       >
// //                         <option>E-Rickshaw</option>
// //                         <option>Auto Rickshaw</option>
// //                         <option>Taxi</option>
// //                         <option>SUV</option>
// //                       </select>
// //                     </div>
// //                     <div>
// //                       <label className="text-xs font-bold text-gray-500 uppercase">
// //                         Vehicle Number
// //                       </label>
// //                       <input
// //                         disabled={profile.isApproved}
// //                         className="w-full p-3 rounded-xl border bg-gray-50"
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
// //                       <label className="text-xs font-bold text-gray-500 uppercase">
// //                         Phone Number
// //                       </label>
// //                       <input
// //                         className="w-full p-3 rounded-xl border bg-gray-50"
// //                         placeholder="Phone"
// //                         value={formData.phone}
// //                         onChange={(e) =>
// //                           setFormData({ ...formData, phone: e.target.value })
// //                         }
// //                       />
// //                     </div>
// //                     <button
// //                       onClick={handleUpdateProfile}
// //                       className="w-full bg-black text-white p-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-gray-800 transition"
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
// import ShareLocationButton from "../components/ShareLocationButton";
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

//   // Fetch Fresh Data
//   useEffect(() => {
//     if (user.token) {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };

//       axios
//         .get(`${API_URL}/api/bookings/complaints/my`, config)
//         .then((res) => setComplaints(res.data));

//       axios
//         .get(`${API_URL}/api/bookings/my`, config)
//         .then((res) => setBookings(res.data));

//       axios
//         .get(`${API_URL}/api/bookings/my-stats`, config)
//         .then((res) => {
//           setProfile(res.data);
//           setRoutes(res.data.availableRoutes || []);
//           setFormData({
//             vehicleNumber: res.data.vehicleNumber || "",
//             serviceType: res.data.serviceType || "E-Rickshaw",
//             phone: res.data.phone || "",
//           });
//         })
//         .catch((err) => console.error(err));
//     }
//   }, [user.token]);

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

//   // Sort Bookings: Newest First
//   const sortedBookings = bookings.sort((a, b) => {
//     const dateA = new Date(a.date || a.createdAt);
//     const dateB = new Date(b.date || b.createdAt);
//     return dateB - dateA;
//   });

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen bg-stone-50 pt-28 pb-12 px-4 font-sans text-stone-800">
//         <div className="max-w-7xl mx-auto">
//           {/* --- HEADER SECTION --- */}
//           <div className="bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-white p-8 mb-10 relative overflow-hidden">
//             {/* Background Decor */}
//             <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-60"></div>

//             <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//               <div className="flex items-center gap-6">
//                 {/* Avatar Placeholder */}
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

//               {/* Stats Cards */}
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
//             {/* --- SIDEBAR NAVIGATION --- */}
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
//                   />
//                   {tab.label}
//                   {activeTab === tab.id && (
//                     <ChevronRight size={16} className="ml-auto opacity-50" />
//                   )}
//                 </button>
//               ))}
//             </div>

//             {/* --- MAIN CONTENT AREA --- */}
//             <div className="lg:col-span-3">
//               {/* TAB 1: OVERVIEW */}
//               {activeTab === "overview" && (
//                 <div className="space-y-8 animate-fade-in">
//                   {/* Bookings Section */}
//                   <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
//                     <div className="flex justify-between items-center mb-8">
//                       <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3">
//                         <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
//                           <Navigation size={24} />
//                         </div>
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
//                               {/* Booking Info */}
//                               <div className="flex-1 space-y-4">
//                                 <div className="flex items-center justify-between md:justify-start gap-3">
//                                   <h3 className="font-bold text-lg text-stone-900">
//                                     {booking.visitor?.name || "Guest Visitor"}
//                                   </h3>
//                                   <span
//                                     className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide border ${
//                                       booking.status === "Confirmed"
//                                         ? "bg-green-50 text-green-700 border-green-200"
//                                         : "bg-red-50 text-red-700 border-red-200"
//                                     }`}
//                                   >
//                                     {booking.status}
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

//                               {/* Action Buttons */}
//                               <div className="md:w-64 flex flex-col justify-center border-t md:border-t-0 md:border-l border-stone-200 md:pl-6 pt-6 md:pt-0">
//                                 {booking.status === "Confirmed" ? (
//                                   <div className="space-y-3">
//                                     <p className="text-xs font-bold text-stone-400 uppercase tracking-wider text-center">
//                                       Actions
//                                     </p>
//                                     <ShareLocationButton
//                                       bookingId={booking._id}
//                                     />
//                                   </div>
//                                 ) : (
//                                   <div className="text-center py-4 bg-stone-100 rounded-xl">
//                                     <p className="text-stone-400 text-sm italic">
//                                       Cancelled
//                                     </p>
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

//                   {/* Inbox Section */}
//                   <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white">
//                     <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-3 mb-6">
//                       <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
//                         <Bell size={24} />
//                       </div>
//                       Inbox
//                     </h2>

//                     <div className="grid md:grid-cols-2 gap-8">
//                       {/* Complaints */}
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

//                       {/* Reviews */}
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
//                     </div>
//                     Route Manager
//                   </h2>

//                   {profile.isApproved ? (
//                     <>
//                       {/* Add Route Form */}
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

//                       {/* Routes List */}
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
//                     </div>
//                     Vehicle & Contact Info
//                   </h2>

//                   {profile.isApproved && (
//                     <div className="mb-8 bg-blue-50 border border-blue-100 text-blue-800 text-sm font-medium p-4 rounded-2xl flex items-center gap-3">
//                       <Lock size={18} className="shrink-0" />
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
import ShareLocationButton from "../components/ShareLocationButton";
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
    }
  }, [user.token]);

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
              <div className="flex gap-4 w-full md:w-auto">
                <div className="flex-1 md:flex-none bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center min-w-[120px]">
                  <div className="flex items-center justify-center gap-2 text-stone-400 mb-1">
                    <ThumbsUp size={14} />{" "}
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Likes
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-stone-900">
                    {profile.likes}
                  </span>
                </div>
                <div className="flex-1 md:flex-none bg-stone-50 p-4 rounded-2xl border border-stone-100 text-center min-w-[120px]">
                  <div className="flex items-center justify-center gap-2 text-stone-400 mb-1">
                    <ThumbsDown size={14} />{" "}
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Dislikes
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-stone-900">
                    {profile.dislikes}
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
                                      booking.status === "Confirmed"
                                        ? "bg-green-50 text-green-700 border-green-200"
                                        : "bg-red-50 text-red-700 border-red-200"
                                    }`}
                                  >
                                    {booking.status}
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
                                  </div>
                                  <div className="flex items-center gap-2 text-stone-500">
                                    <Calendar size={14} />{" "}
                                    {new Date(
                                      booking.date || booking.createdAt
                                    ).toLocaleDateString()}
                                  </div>
                                  <div className="flex items-center gap-2 text-stone-500">
                                    <Clock size={14} />{" "}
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
                                {booking.status === "Confirmed" ? (
                                  <div className="space-y-3">
                                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider text-center">
                                      Actions
                                    </p>
                                    <ShareLocationButton
                                      bookingId={booking._id}
                                    />
                                  </div>
                                ) : (
                                  <div className="text-center py-4 bg-stone-100 rounded-xl">
                                    <p className="text-stone-400 text-sm italic">
                                      Cancelled
                                    </p>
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