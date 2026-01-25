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
} from "lucide-react";

const ProviderDashboard = () => {
  // 👇 1. ADD THIS LINE (The Smart Switch)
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
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch Fresh Data
  useEffect(() => {
    if (user.token) {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };

      // Get Complaints
      // 👇 REPLACED localhost
      axios
        .get(`${API_URL}/api/bookings/complaints/my`, config)
        .then((res) => setComplaints(res.data));

      // Get Live Stats & Profile Data
      // 👇 REPLACED localhost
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
      // 👇 REPLACED localhost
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
      // 👇 REPLACED localhost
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
      // 👇 REPLACED localhost
      const { data } = await axios.delete(
        `${API_URL}/api/bookings/routes/${id}`,
        config
      );
      setRoutes(data);
    } catch (err) {
      alert("Failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                Hello, {profile.name} 👋
              </h1>
              <p className="text-gray-500 mt-2 flex items-center gap-2">
                {profile.isApproved ? (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <BadgeCheck size={14} /> Verified Driver
                  </span>
                ) : (
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <AlertTriangle size={14} /> Approval Pending
                  </span>
                )}
                <span className="text-sm text-gray-400">
                  • {formData.serviceType}
                </span>
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-50 p-4 rounded-2xl min-w-[100px] text-center border border-blue-100">
                <span className="block text-2xl font-bold text-blue-700">
                  {profile.likes}
                </span>
                <span className="text-xs text-blue-500 font-bold uppercase">
                  Satisfied
                </span>
              </div>
              <div className="bg-red-50 p-4 rounded-2xl min-w-[100px] text-center border border-red-100">
                <span className="block text-2xl font-bold text-red-700">
                  {profile.dislikes}
                </span>
                <span className="text-xs text-red-500 font-bold uppercase">
                  Unsatisfied
                </span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="space-y-2">
              {["overview", "routes", "profile"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center gap-3 transition-all capitalize ${
                    activeTab === tab
                      ? "bg-black text-white shadow-lg"
                      : "bg-white text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {tab === "overview" && <TrendingUp size={20} />}
                  {tab === "routes" && <MapPin size={20} />}
                  {tab === "profile" && <Car size={20} />}
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {/* TAB 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Bell className="text-orange-500" /> Inbox
                  </h2>

                  {/* Complaints */}
                  <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">
                    Official Reports
                  </h3>
                  {complaints.length === 0 ? (
                    <p className="text-sm text-gray-400 bg-gray-50 p-3 rounded-xl text-center mb-6">
                      No complaints.
                    </p>
                  ) : (
                    <div className="space-y-3 mb-6">
                      {complaints.map((c, i) => (
                        <div
                          key={i}
                          className="bg-red-50 p-4 rounded-xl border border-red-100"
                        >
                          <div className="text-red-800 font-bold text-sm flex gap-2">
                            <Flag size={16} /> Reported Issue
                          </div>
                          <p className="text-red-600 text-sm mt-1">
                            "{c.reason}"
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reviews */}
                  <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">
                    Recent Reviews
                  </h3>
                  <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
                    {profile.reviews && profile.reviews.length > 0 ? (
                      profile.reviews
                        .slice()
                        .reverse()
                        .map((r, i) => (
                          <div
                            key={i}
                            className="bg-gray-50 p-4 rounded-xl border border-gray-200"
                          >
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-sm flex items-center gap-2">
                                <User size={14} /> {r.visitorName || "Visitor"}
                              </span>
                              <span className="text-[10px] text-gray-400">
                                {new Date(r.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-gray-600 text-sm italic">
                              "{r.comment}"
                            </p>
                          </div>
                        ))
                    ) : (
                      <p className="text-sm text-gray-400 bg-gray-50 p-3 rounded-xl text-center">
                        No reviews yet.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: ROUTES */}
              {activeTab === "routes" && (
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <MapPin className="text-blue-600" /> Route Manager
                  </h2>
                  {profile.isApproved ? (
                    <>
                      <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 mb-6 flex gap-2">
                        <input
                          placeholder="From"
                          className="flex-1 p-2 rounded border text-sm"
                          value={newRoute.from}
                          onChange={(e) =>
                            setNewRoute({ ...newRoute, from: e.target.value })
                          }
                        />
                        <input
                          placeholder="To"
                          className="flex-1 p-2 rounded border text-sm"
                          value={newRoute.to}
                          onChange={(e) =>
                            setNewRoute({ ...newRoute, to: e.target.value })
                          }
                        />
                        <input
                          type="number"
                          placeholder="₹"
                          className="w-20 p-2 rounded border text-sm"
                          value={newRoute.price}
                          onChange={(e) =>
                            setNewRoute({ ...newRoute, price: e.target.value })
                          }
                        />
                        <button
                          onClick={handleAddRoute}
                          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                        >
                          <Plus />
                        </button>
                      </div>
                      <div className="space-y-2">
                        {routes.map((r, i) => (
                          <div
                            key={i}
                            className="flex justify-between items-center p-3 border rounded-xl hover:bg-gray-50"
                          >
                            <span className="font-bold text-sm text-gray-700">
                              {r.from} ➝ {r.to}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                                ₹{r.price}
                              </span>
                              <button
                                onClick={() => handleDeleteRoute(r._id)}
                                className="text-red-400 hover:text-red-600"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        ))}
                        {routes.length === 0 && (
                          <p className="text-center text-gray-400 py-4">
                            No routes added.
                          </p>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12 bg-yellow-50 rounded-2xl border border-yellow-200 border-dashed">
                      <AlertTriangle
                        size={48}
                        className="text-yellow-500 mx-auto mb-3"
                      />
                      <h3 className="font-bold text-yellow-800">
                        Account Pending
                      </h3>
                      <p className="text-sm text-yellow-600">
                        Admin approval is required to add routes.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: PROFILE (LOCKED LOGIC HERE) */}
              {activeTab === "profile" && (
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Car className="text-black" /> Vehicle Info
                  </h2>

                  {/* Warning if Locked */}
                  {profile.isApproved && (
                    <div className="mb-4 bg-blue-50 text-blue-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
                      <Lock size={14} /> Vehicle details are locked because you
                      are verified. Contact Admin to change.
                    </div>
                  )}

                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Service Type
                      </label>
                      <select
                        disabled={profile.isApproved} // ✨ LOCK IF APPROVED
                        className={`w-full p-3 rounded-xl border ${
                          profile.isApproved
                            ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                            : "bg-gray-50"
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
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Vehicle Number
                      </label>
                      <input
                        disabled={profile.isApproved} // ✨ LOCK IF APPROVED
                        className={`w-full p-3 rounded-xl border ${
                          profile.isApproved
                            ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                            : "bg-gray-50"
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
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Phone Number
                      </label>
                      <input
                        className="w-full p-3 rounded-xl border bg-gray-50"
                        placeholder="Phone (Editable)"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>

                    <button
                      onClick={handleUpdateProfile}
                      className="w-full bg-black text-white p-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-gray-800 transition"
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
