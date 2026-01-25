import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import AuthContext from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Loader, ArrowRight, Sparkles, Quote } from "lucide-react";

// ✨ UPDATED: User-Provided Images with Divine Quotes
const SLIDES = [
  {
    // Ghats
    url: "https://images.unsplash.com/photo-1665680878111-9d14f3745a9e?q=80&w=1170&auto=format&fit=crop",
    text: "Sacred Waters of Yamuna",
    subtext: "Let the holy river wash away your worries and bring inner peace.",
  },
  {
    // Aarti (Instruments/People)
    url: "https://images.unsplash.com/photo-1665413793441-13aedeb062d3?q=80&w=2158&auto=format&fit=crop",
    text: "Divine Symphony",
    subtext: "Immerse yourself in the soulful rhythm of the evening Aarti.",
  },
  {
    // Temples (Architecture)
    url: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?q=80&w=748&auto=format&fit=crop",
    text: "Ancient Sanctity",
    subtext: "Step into the timeless realm of devotion and heritage.",
  },
  {
    // Night/Fire Vibe (iStock)
    url: "https://media.istockphoto.com/id/516984446/photo/varanasi-burning-grounds-at-night.jpg?s=2048x2048&w=is&k=20&c=uc2d_7vaGtAJJ9FrHuMtwNzaNmOwtc8GBTif85Aq_DI=",
    text: "Eternal Light",
    subtext: "Where faith burns brighter than the lamps in the dark.",
  },
];

const Login = () => {
  // 👇 1. ADD THIS SMART SWITCH
  const API_URL = import.meta.env.VITE_API_URL;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔄 Auto-Rotate Images every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 👇 2. USE THE VARIABLE HERE
      const { data } = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });
      login(data);

      // Role Based Redirect
      if (data.role === "admin") navigate("/admin");
      else if (data.role === "service_provider") navigate("/provider");
      else navigate("/planner");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 px-4 pt-20 pb-10">
        {/* Main Card Container */}
        <div className="flex w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/60 relative z-10">
          {/* --- LEFT: DYNAMIC SLIDESHOW --- */}
          <div className="hidden lg:block w-1/2 relative overflow-hidden bg-gray-900">
            {SLIDES.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={slide.url}
                  alt="Braj Darshan"
                  className="w-full h-full object-cover opacity-90 scale-105"
                />
                {/* Dark Gradient Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              </div>
            ))}

            {/* Floating Text Content */}
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white z-20">
              <div className="bg-white/10 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center mb-6 border border-white/20 animate-bounce-slow">
                <Sparkles
                  className="text-yellow-300 fill-yellow-300"
                  size={24}
                />
              </div>

              <div className="h-28">
                {SLIDES.map((slide, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-1000 absolute ${
                      index === currentSlide
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <h2 className="text-4xl font-serif font-bold mb-3 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-orange-100">
                      {slide.text}
                    </h2>
                    <p className="text-lg text-gray-200 font-light leading-relaxed">
                      {slide.subtext}
                    </p>
                  </div>
                ))}
              </div>

              {/* Slider Dots */}
              <div className="flex gap-2 mt-8">
                {SLIDES.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      idx === currentSlide
                        ? "w-8 bg-orange-500"
                        : "w-2 bg-white/40"
                    }`}
                    onClick={() => setCurrentSlide(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* --- RIGHT: LOGIN FORM --- */}
          <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white relative">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-orange-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>

            <div className="max-w-md mx-auto w-full relative z-10">
              <div className="mb-10">
                <h2 className="text-4xl font-bold text-gray-900 mb-2 font-serif">
                  Welcome Back
                </h2>
                <p className="text-gray-500 flex items-center gap-2">
                  Resume your spiritual journey{" "}
                  <Quote
                    size={14}
                    className="rotate-180 text-orange-400 fill-orange-400"
                  />
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <div className="group">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
                    Email Address
                  </label>
                  <div className="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                    <div className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center text-gray-400 group-focus-within:text-orange-500 transition-colors">
                      <Mail size={20} />
                    </div>
                    <input
                      type="email"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all font-medium text-gray-700 placeholder-gray-400"
                      placeholder="devotee@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="group">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
                    Password
                  </label>
                  <div className="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                    <div className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center text-gray-400 group-focus-within:text-orange-500 transition-colors">
                      <Lock size={20} />
                    </div>
                    <input
                      type="password"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all font-medium text-gray-700 placeholder-gray-400"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:shadow-orange-900/20 transform hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-3 group"
                >
                  {loading ? (
                    <Loader className="animate-spin text-orange-400" />
                  ) : (
                    <>
                      Sign In
                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-1 transition-transform text-orange-400"
                      />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="text-orange-600 font-bold hover:text-orange-700 hover:underline transition relative z-10"
                  >
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
