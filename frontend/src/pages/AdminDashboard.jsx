// import React, { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import AuthContext from "../context/AuthContext";
// import {
//   CheckCircle,
//   XCircle,
//   Trash2,
//   ThumbsUp,
//   ThumbsDown,
//   Flag,
//   User,
//   Car,
// } from "lucide-react";

// const AdminDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [providers, setProviders] = useState([]);
//   const [complaints, setComplaints] = useState([]);

//   // Fetch all data
//   const fetchData = async () => {
//     try {
//       const config = { headers: { Authorization: `Bearer ${user.token}` } };

//       const provRes = await axios.get(
//         "http://localhost:5000/api/admin/providers",
//         config
//       );
//       setProviders(provRes.data);

//       const compRes = await axios.get(
//         "http://localhost:5000/api/admin/complaints",
//         config
//       );
//       setComplaints(compRes.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [user]);

//   const handleApprove = async (id) => {
//     try {
//       await axios.put(
//         `http://localhost:5000/api/admin/approve/${id}`,
//         {},
//         { headers: { Authorization: `Bearer ${user.token}` } }
//       );
//       fetchData();
//     } catch (err) {
//       alert("Action failed");
//     }
//   };

//   const handleDeleteUser = async (id) => {
//     if (!window.confirm("Delete User?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
//         headers: { Authorization: `Bearer ${user.token}` },
//       });
//       fetchData();
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//   const handleResolveComplaint = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/admin/complaints/${id}`, {
//         headers: { Authorization: `Bearer ${user.token}` },
//       });
//       fetchData();
//     } catch (err) {
//       alert("Resolve failed");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="pt-24 px-6 max-w-7xl mx-auto pb-12">
//         <h1 className="text-3xl font-bold mb-8">Admin Control Panel</h1>

//         <div className="grid lg:grid-cols-2 gap-8">
//           {/* DRIVER MANAGEMENT */}
//           <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden lg:col-span-2">
//             <div className="p-6 border-b bg-gray-50 flex justify-between">
//               <h2 className="text-xl font-bold text-gray-700">
//                 Driver Verification & Quality
//               </h2>
//               <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
//                 {providers.length} Drivers
//               </span>
//             </div>
//             <div className="overflow-x-auto max-h-96">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-500">
//                   <tr>
//                     <th className="p-4">Driver Name</th>
//                     <th className="p-4">Vehicle Info</th> {/* ✨ NEW COLUMN */}
//                     <th className="p-4">Reviews & Stats</th>
//                     <th className="p-4">Status</th>
//                     <th className="p-4 text-right">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-50">
//                   {providers.map((p) => (
//                     <tr key={p._id} className="hover:bg-gray-50">
//                       {/* 1. Name */}
//                       <td className="p-4 font-bold text-gray-900">
//                         <div className="flex items-center gap-2">
//                           <User size={16} className="text-gray-400" /> {p.name}
//                         </div>
//                         <div className="text-xs text-gray-400 ml-6">
//                           {p.phone}
//                         </div>
//                       </td>

//                       {/* 2. Vehicle Info (Separate Column) */}
//                       <td className="p-4">
//                         <div className="font-bold text-gray-800 flex items-center gap-2">
//                           <Car size={16} className="text-blue-500" />{" "}
//                           {p.vehicleNumber || "N/A"}
//                         </div>
//                         <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 mt-1 inline-block">
//                           {p.serviceType}
//                         </span>
//                       </td>

//                       {/* 3. Reviews */}
//                       <td className="p-4">
//                         <div className="flex gap-2 mb-1">
//                           <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">
//                             <ThumbsUp size={12} /> {p.likes}
//                           </span>
//                           <span className="flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 rounded text-xs font-bold">
//                             <ThumbsDown size={12} /> {p.dislikes}
//                           </span>
//                         </div>
//                         {p.reviews && p.reviews.length > 0 && (
//                           <div className="text-[10px] text-gray-500 italic truncate max-w-[150px] border-l-2 border-gray-200 pl-2">
//                             "{p.reviews[p.reviews.length - 1].comment}"
//                           </div>
//                         )}
//                       </td>

//                       {/* 4. Status */}
//                       <td className="p-4">
//                         {p.isApproved ? (
//                           <span className="text-green-600 font-bold flex gap-1 items-center">
//                             <CheckCircle size={14} /> Live
//                           </span>
//                         ) : (
//                           <span className="text-yellow-600 font-bold flex gap-1 items-center">
//                             <XCircle size={14} /> Pending
//                           </span>
//                         )}
//                       </td>

//                       {/* 5. Actions */}
//                       <td className="p-4 text-right flex justify-end gap-2">
//                         {!p.isApproved && (
//                           <button
//                             onClick={() => handleApprove(p._id)}
//                             className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 shadow-sm"
//                           >
//                             Verify
//                           </button>
//                         )}
//                         <button
//                           onClick={() => handleDeleteUser(p._id)}
//                           className="bg-white border border-gray-200 text-red-500 p-1.5 rounded-lg hover:bg-red-50 hover:border-red-200"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* COMPLAINTS BOX */}
//           <div className="bg-white rounded-3xl shadow-xl border border-red-100 overflow-hidden lg:col-span-2">
//             <div className="p-6 border-b bg-red-50 flex justify-between items-center">
//               <h2 className="text-xl font-bold text-red-900 flex gap-2">
//                 <Flag /> Active Complaints
//               </h2>
//               <span className="bg-white text-red-800 px-3 py-1 rounded-full text-xs font-bold">
//                 {complaints.length} Pending
//               </span>
//             </div>
//             <div className="p-0">
//               {complaints.length === 0 ? (
//                 <p className="p-8 text-center text-gray-400">
//                   No active complaints.
//                 </p>
//               ) : (
//                 <table className="w-full text-left text-sm">
//                   <tbody className="divide-y divide-gray-100">
//                     {complaints.map((c) => (
//                       <tr key={c._id} className="hover:bg-red-50">
//                         <td className="p-4 font-bold text-gray-700">
//                           {c.visitor?.name || "Unknown"}
//                         </td>
//                         <td className="p-4">
//                           <div className="text-xs text-gray-500">Reported:</div>
//                           <div className="font-bold text-gray-800">
//                             {c.provider?.name}
//                           </div>
//                         </td>
//                         <td className="p-4 text-red-600 font-medium">
//                           "{c.reason}"
//                         </td>
//                         <td className="p-4 text-right">
//                           <button
//                             onClick={() => handleResolveComplaint(c._id)}
//                             className="bg-green-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-green-700"
//                           >
//                             Resolve
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
// export default AdminDashboard;
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import AuthContext from "../context/AuthContext";
import {
  CheckCircle,
  XCircle,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  Flag,
  User,
  Car,
  BookOpen, // Icon for Guide
  Languages, // Icon for Skills
} from "lucide-react";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("drivers"); // 'drivers' or 'guides'

  const [providers, setProviders] = useState([]);
  const [guides, setGuides] = useState([]); // ✨ NEW STATE
  const [complaints, setComplaints] = useState([]);

  // Fetch all data
  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };

      // 1. Fetch Drivers
      const provRes = await axios.get(
        "http://localhost:5000/api/admin/providers",
        config
      );
      setProviders(provRes.data);

      // 2. Fetch Guides ✨
      const guideRes = await axios.get(
        "http://localhost:5000/api/admin/guides",
        config
      );
      setGuides(guideRes.data);

      // 3. Fetch Complaints
      const compRes = await axios.get(
        "http://localhost:5000/api/admin/complaints",
        config
      );
      setComplaints(compRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // --- ACTIONS ---

  // Approve Driver
  const handleApproveDriver = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      fetchData();
    } catch (err) {
      alert("Action failed");
    }
  };

  // Approve Guide ✨
  const handleApproveGuide = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/approve-guide/${id}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      fetchData();
    } catch (err) {
      alert("Action failed");
    }
  };

  // Delete Driver
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete User?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  // Delete Guide ✨
  const handleDeleteGuide = async (id) => {
    if (!window.confirm("Delete Guide Profile?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/guides/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleResolveComplaint = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/complaints/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchData();
    } catch (err) {
      alert("Resolve failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-24 px-6 max-w-7xl mx-auto pb-12">
        {/* HEADER & TABS */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Control Panel</h1>

          <div className="bg-gray-100 p-1 rounded-xl flex gap-1">
            <button
              onClick={() => setActiveTab("drivers")}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === "drivers"
                  ? "bg-white shadow-md text-blue-600"
                  : "text-gray-500 hover:bg-gray-200"
              }`}
            >
              <Car size={16} /> Manage Drivers
            </button>
            <button
              onClick={() => setActiveTab("guides")}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === "guides"
                  ? "bg-white shadow-md text-orange-600"
                  : "text-gray-500 hover:bg-gray-200"
              }`}
            >
              <BookOpen size={16} /> Manage Guides
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* MAIN MANAGEMENT TABLE (SWITCHES BASED ON TAB) */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden lg:col-span-2">
            {/* --- VIEW 1: DRIVERS --- */}
            {activeTab === "drivers" && (
              <>
                <div className="p-6 border-b bg-gray-50 flex justify-between">
                  <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                    <Car className="text-blue-500" /> Driver Verification
                  </h2>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                    {providers.length} Drivers
                  </span>
                </div>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-500">
                      <tr>
                        <th className="p-4">Driver Name</th>
                        <th className="p-4">Vehicle Info</th>
                        <th className="p-4">Stats</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {providers.map((p) => (
                        <tr key={p._id} className="hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-900">
                            <div className="flex items-center gap-2">
                              <User size={16} className="text-gray-400" />{" "}
                              {p.name}
                            </div>
                            <div className="text-xs text-gray-400 ml-6">
                              {p.phone}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-gray-800 flex items-center gap-2">
                              <Car size={16} className="text-blue-500" />{" "}
                              {p.vehicleNumber || "N/A"}
                            </div>
                            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 mt-1 inline-block">
                              {p.serviceType}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold w-fit">
                              <ThumbsUp size={12} /> {p.likes}
                            </span>
                          </td>
                          <td className="p-4">
                            {p.isApproved ? (
                              <span className="text-green-600 font-bold flex gap-1 items-center">
                                <CheckCircle size={14} /> Live
                              </span>
                            ) : (
                              <span className="text-yellow-600 font-bold flex gap-1 items-center">
                                <XCircle size={14} /> Pending
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-right flex justify-end gap-2">
                            {!p.isApproved && (
                              <button
                                onClick={() => handleApproveDriver(p._id)}
                                className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 shadow-sm"
                              >
                                Verify
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteUser(p._id)}
                              className="bg-white border border-gray-200 text-red-500 p-1.5 rounded-lg hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* --- VIEW 2: GUIDES (✨ NEW) --- */}
            {activeTab === "guides" && (
              <>
                <div className="p-6 border-b bg-gray-50 flex justify-between">
                  <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                    <BookOpen className="text-orange-500" /> Guide Verification
                  </h2>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-bold">
                    {guides.length} Guides
                  </span>
                </div>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-500">
                      <tr>
                        <th className="p-4">Guide Name</th>
                        <th className="p-4">Expertise</th>
                        <th className="p-4">Price/Day</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {guides.map((g) => (
                        <tr key={g._id} className="hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-900">
                            <div className="flex items-center gap-2">
                              <User size={16} className="text-gray-400" />{" "}
                              {g.name}
                            </div>
                            <div className="text-xs text-gray-400 ml-6">
                              {g.contact}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-gray-800 flex items-center gap-2">
                              <Languages
                                size={16}
                                className="text-orange-500"
                              />{" "}
                              {g.languages}
                            </div>
                            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 mt-1 inline-block">
                              {g.experience} Exp.
                            </span>
                          </td>
                          <td className="p-4 font-bold text-gray-800">
                            ₹{g.price}
                          </td>
                          <td className="p-4">
                            {g.isApproved ? (
                              <span className="text-green-600 font-bold flex gap-1 items-center">
                                <CheckCircle size={14} /> Approved
                              </span>
                            ) : (
                              <span className="text-yellow-600 font-bold flex gap-1 items-center">
                                <XCircle size={14} /> Pending
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-right flex justify-end gap-2">
                            {!g.isApproved && (
                              <button
                                onClick={() => handleApproveGuide(g._id)}
                                className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 shadow-sm"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteGuide(g._id)}
                              className="bg-white border border-gray-200 text-red-500 p-1.5 rounded-lg hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          {/* COMPLAINTS BOX (Always Visible) */}
          <div className="bg-white rounded-3xl shadow-xl border border-red-100 overflow-hidden lg:col-span-2">
            <div className="p-6 border-b bg-red-50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-red-900 flex gap-2">
                <Flag /> Active Complaints
              </h2>
              <span className="bg-white text-red-800 px-3 py-1 rounded-full text-xs font-bold">
                {complaints.length} Pending
              </span>
            </div>
            <div className="p-0">
              {complaints.length === 0 ? (
                <p className="p-8 text-center text-gray-400">
                  No active complaints.
                </p>
              ) : (
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-gray-100">
                    {complaints.map((c) => (
                      <tr key={c._id} className="hover:bg-red-50">
                        <td className="p-4 font-bold text-gray-700">
                          {c.visitor?.name || "Unknown"}
                        </td>
                        <td className="p-4">
                          <div className="text-xs text-gray-500">Reported:</div>
                          <div className="font-bold text-gray-800">
                            {c.provider?.name}
                          </div>
                        </td>
                        <td className="p-4 text-red-600 font-medium">
                          "{c.reason}"
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleResolveComplaint(c._id)}
                            className="bg-green-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-green-700"
                          >
                            Resolve
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default AdminDashboard;