import React, { useState, useContext } from "react";
import axios from "axios";
import AuthContext from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Loader,
  Car,
  Map,
  CheckCircle2,
  ShieldAlert,
  KeyRound,
} from "lucide-react";

const Register = () => {
  // 👇 1. ADD THIS SMART SWITCH
  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "visitor",
    adminSecret: "",
  });

  const { login } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 👇 2. USE THE VARIABLE HERE
      const { data } = await axios.post(
        `${API_URL}/api/auth/register`,
        formData
      );
      login(data);

      if (data.role === "admin") navigate("/admin");
      else if (data.role === "service_provider") navigate("/provider");
      else navigate("/planner");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-orange-50 px-4 pt-24 pb-12">
        <div className="flex w-full max-w-6xl bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
          {/* Form Side */}
          <div className="w-full lg:w-3/5 p-8 md:p-16">
            <div className="max-w-xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                Create Account
              </h2>
              <p className="text-gray-500 mb-8">
                Join our community to explore or serve in Braj.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* ROLE SELECTION */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {/* Visitor */}
                  <div
                    onClick={() =>
                      setFormData({ ...formData, role: "visitor" })
                    }
                    className={`cursor-pointer p-4 rounded-2xl border-2 transition-all duration-300 relative ${
                      formData.role === "visitor"
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    {formData.role === "visitor" && (
                      <CheckCircle2
                        className="absolute top-2 right-2 text-orange-600"
                        size={16}
                      />
                    )}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        formData.role === "visitor"
                          ? "bg-orange-200 text-orange-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Map size={20} />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm">Visitor</h3>
                    <p className="text-[10px] text-gray-500 mt-1">Plan Trips</p>
                  </div>

                  {/* Driver */}
                  <div
                    onClick={() =>
                      setFormData({ ...formData, role: "service_provider" })
                    }
                    className={`cursor-pointer p-4 rounded-2xl border-2 transition-all duration-300 relative ${
                      formData.role === "service_provider"
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    {formData.role === "service_provider" && (
                      <CheckCircle2
                        className="absolute top-2 right-2 text-blue-600"
                        size={16}
                      />
                    )}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        formData.role === "service_provider"
                          ? "bg-blue-200 text-blue-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Car size={20} />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm">Driver</h3>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Offer Rides
                    </p>
                  </div>

                  {/* Admin */}
                  <div
                    onClick={() => setFormData({ ...formData, role: "admin" })}
                    className={`cursor-pointer p-4 rounded-2xl border-2 transition-all duration-300 relative ${
                      formData.role === "admin"
                        ? "border-red-500 bg-red-50"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    {formData.role === "admin" && (
                      <CheckCircle2
                        className="absolute top-2 right-2 text-red-600"
                        size={16}
                      />
                    )}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        formData.role === "admin"
                          ? "bg-red-200 text-red-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <ShieldAlert size={20} />
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm">Admin</h3>
                    <p className="text-[10px] text-gray-500 mt-1">Manage App</p>
                  </div>
                </div>

                {/* INPUT FIELDS */}
                <div className="space-y-4">
                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-black focus:ring-1 focus:ring-black outline-none transition font-medium"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="email"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-black focus:ring-1 focus:ring-black outline-none transition font-medium"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="relative">
                    <Lock
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="password"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-black focus:ring-1 focus:ring-black outline-none transition font-medium"
                      placeholder="Create Password"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* ✨ ADMIN SECRET KEY (Standard Styling) */}
                  {formData.role === "admin" && (
                    <div className="relative animate-fade-in">
                      <KeyRound
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={20}
                      />
                      <input
                        type="password"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-black focus:ring-1 focus:ring-black outline-none transition font-medium"
                        placeholder="Admin Secret Key"
                        value={formData.adminSecret}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            adminSecret: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-2 text-white ${
                    formData.role === "visitor"
                      ? "bg-orange-600 hover:bg-orange-700"
                      : formData.role === "service_provider"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {loading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    "Sign Up Now"
                  )}
                </button>
              </form>

              <p className="mt-8 text-center text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-black hover:underline"
                >
                  Log In
                </Link>
              </p>
            </div>
          </div>

          {/* Image Side */}
          <div className="hidden lg:block w-2/5 relative">
            <img
              src="https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?q=80&w=1470&auto=format&fit=crop"
              alt="Indian Street Yatra"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
            <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h3 className="text-3xl font-bold font-serif">
                Start your Yatra.
              </h3>
              <p className="opacity-90 mt-2">
                Join thousands of devotees exploring the divine path.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
