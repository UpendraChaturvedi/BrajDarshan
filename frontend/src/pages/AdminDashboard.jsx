import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import AuthContext from "../context/AuthContext";
import {
  CheckCircle,
  XCircle,
  Trash2,
  ThumbsUp,
  Flag,
  User,
  Car,
  Bus,
  Plus,
  CreditCard,
  Wallet,
} from "lucide-react";

const AdminDashboard = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("drivers"); // 'drivers', 'buses', or 'payouts'

  // Data States
  const [providers, setProviders] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [buses, setBuses] = useState([]);
  const [allBookings, setAllBookings] = useState([]);

  // Form State for New Bus
  const [newBus, setNewBus] = useState({
    busNumber: "",
    startPoint: "",
    endPoint: "",
    ticketPrice: "",
    frequency: "",
  });

  // Fetch all data
  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };

      const provRes = await axios.get(`${API_URL}/api/admin/providers`, config);
      setProviders(provRes.data);

      const compRes = await axios.get(
        `${API_URL}/api/admin/complaints`,
        config
      );
      setComplaints(compRes.data);

      const busRes = await axios.get(`${API_URL}/api/admin/public-bus`);
      setBuses(busRes.data);

      // Fetch all bookings for the payout screen
      const bookingRes = await axios.get(
        `${API_URL}/api/bookings/all-admin`,
        config
      );
      setAllBookings(bookingRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // --- ACTIONS ---
  const handleApproveDriver = async (id) => {
    try {
      await axios.put(
        `${API_URL}/api/admin/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      fetchData();
    } catch (err) {
      alert("Action failed");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete User?")) return;
    try {
      await axios.delete(`${API_URL}/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`${API_URL}/api/admin/public-bus`, newBus, config);
      setNewBus({
        busNumber: "",
        startPoint: "",
        endPoint: "",
        ticketPrice: "",
        frequency: "",
      });
      fetchData();
      alert("Bus Route Added ✅");
    } catch (err) {
      alert("Failed to add bus");
    }
  };

  const handleDeleteBus = async (id) => {
    if (!window.confirm("Remove this bus route?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`${API_URL}/api/admin/public-bus/${id}`, config);
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleResolveComplaint = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/admin/complaints/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchData();
    } catch (err) {
      alert("Resolve failed");
    }
  };

  // --- PAYOUT CALCULATIONS ---
  const totalEscrow = allBookings
    .filter(
      (b) =>
        b.isPaid && b.paymentMethod === "Online" && b.status === "Completed"
    )
    .reduce((sum, b) => sum + b.amount, 0);

  const driverPayouts = {};
  allBookings.forEach((b) => {
    if (
      b.isPaid &&
      b.paymentMethod === "Online" &&
      b.status === "Completed" &&
      b.provider
    ) {
      if (!driverPayouts[b.provider._id]) {
        driverPayouts[b.provider._id] = {
          name: b.provider.name,
          phone: b.provider.phone,
          amount: 0,
        };
      }
      driverPayouts[b.provider._id].amount += b.amount;
    }
  });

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
              onClick={() => setActiveTab("buses")}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === "buses"
                  ? "bg-white shadow-md text-green-600"
                  : "text-gray-500 hover:bg-gray-200"
              }`}
            >
              <Bus size={16} /> Govt. Buses
            </button>
            <button
              onClick={() => setActiveTab("payouts")}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === "payouts"
                  ? "bg-white shadow-md text-purple-600"
                  : "text-gray-500 hover:bg-gray-200"
              }`}
            >
              <Wallet size={16} /> Escrow & Payouts
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* MAIN CONTENT AREA */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden lg:col-span-2">
            {/* === DRIVERS TAB === */}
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

            {/* === BUSES TAB === */}
            {activeTab === "buses" && (
              <>
                <div className="p-6 border-b bg-gray-50">
                  <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2 mb-4">
                    <Bus className="text-green-500" /> Manage Government Buses
                  </h2>
                  <form
                    onSubmit={handleAddBus}
                    className="flex flex-wrap gap-2 items-end"
                  >
                    <div className="flex-1 min-w-[120px]">
                      <label className="text-xs font-bold text-gray-500">
                        Bus No.
                      </label>
                      <input
                        className="w-full p-2 border rounded-lg text-sm"
                        placeholder="e.g. UP-85-1234"
                        value={newBus.busNumber}
                        onChange={(e) =>
                          setNewBus({ ...newBus, busNumber: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="flex-1 min-w-[120px]">
                      <label className="text-xs font-bold text-gray-500">
                        Start
                      </label>
                      <input
                        className="w-full p-2 border rounded-lg text-sm"
                        placeholder="Mathura"
                        value={newBus.startPoint}
                        onChange={(e) =>
                          setNewBus({ ...newBus, startPoint: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="flex-1 min-w-[120px]">
                      <label className="text-xs font-bold text-gray-500">
                        End
                      </label>
                      <input
                        className="w-full p-2 border rounded-lg text-sm"
                        placeholder="Vrindavan"
                        value={newBus.endPoint}
                        onChange={(e) =>
                          setNewBus({ ...newBus, endPoint: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="w-24">
                      <label className="text-xs font-bold text-gray-500">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        className="w-full p-2 border rounded-lg text-sm"
                        placeholder="20"
                        value={newBus.ticketPrice}
                        onChange={(e) =>
                          setNewBus({ ...newBus, ticketPrice: e.target.value })
                        }
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 flex items-center gap-1 text-sm font-bold h-[38px]"
                    >
                      <Plus size={16} /> Add Bus
                    </button>
                  </form>
                </div>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-500">
                      <tr>
                        <th className="p-4">Bus Info</th>
                        <th className="p-4">Price</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {buses.map((bus) => (
                        <tr key={bus._id} className="hover:bg-gray-50">
                          <td className="p-4">
                            <span className="font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded text-xs mr-2">
                              {bus.busNumber}
                            </span>
                            <span className="text-gray-700 font-medium">
                              {bus.startPoint} ➝ {bus.endPoint}
                            </span>
                          </td>
                          <td className="p-4 font-bold text-green-700">
                            ₹{bus.ticketPrice}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleDeleteBus(bus._id)}
                              className="bg-white border border-gray-200 text-red-500 p-1.5 rounded-lg hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {buses.length === 0 && (
                        <tr>
                          <td
                            colSpan="3"
                            className="p-8 text-center text-gray-400"
                          >
                            No government buses added yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* === PAYOUTS TAB === */}
            {activeTab === "payouts" && (
              <>
                <div className="p-6 border-b bg-purple-50 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-purple-900 flex items-center gap-2">
                    <Wallet className="text-purple-600" /> Financial Overview
                  </h2>
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md">
                    Total Escrow: ₹{totalEscrow}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-700 mb-4">
                    Pending Payouts to Drivers
                  </h3>
                  {Object.keys(driverPayouts).length === 0 ? (
                    <p className="text-gray-400 italic">
                      No pending payouts required. All drivers are fully
                      settled.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {Object.values(driverPayouts).map((driver, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-200"
                        >
                          <div>
                            <p className="font-bold text-gray-900">
                              {driver.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              Contact: {driver.phone}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-400 uppercase font-bold tracking-wide">
                              You Owe
                            </p>
                            <p className="text-xl font-bold text-green-600">
                              ₹{driver.amount}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* === COMPLAINTS BOX (Always Visible) === */}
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
