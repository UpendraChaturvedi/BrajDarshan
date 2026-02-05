import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  ArrowRight,
  Map,
  ShieldCheck,
  Star,
  Zap,
  Smartphone,
  Quote,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-900">
        {/* Background Image with Parallax Scale */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2000" // Artistic Temple Shot
            className="w-full h-full object-cover opacity-60 animate-slow-zoom"
            alt="Vrindavan Art"
          />
          {/* Cinematic Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-stone-900/60"></div>
        </div>

        {/* Hero Text */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md animate-fade-in-up">
            <Star size={12} className="fill-amber-300" />
            The Official Braj Yatra App
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-[1.1] drop-shadow-2xl animate-fade-in-up delay-100">
            Heritage meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600">
              Technology.
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-stone-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in-up delay-200">
            Plan your divine journey, book verified rides, and navigate
            Mathura-Vrindavan with AI-powered precision.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-fade-in-up delay-300">
            <Link to="/planner">
              <button className="relative overflow-hidden group bg-amber-500 text-stone-950 px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:shadow-[0_0_60px_rgba(245,158,11,0.6)] transition-all transform hover:-translate-y-1">
                <span className="relative z-10 flex items-center gap-2">
                  Plan My Trip{" "}
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              </button>
            </Link>

            <Link
              to="/register"
              className="text-white/80 font-medium hover:text-white flex items-center gap-2 transition-colors border-b border-transparent hover:border-white pb-0.5"
            >
              I am a Driver / Provider <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= STATS STRIP ================= */}
      <div className="bg-stone-950 border-y border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap justify-around items-center gap-8 text-center md:text-left">
          {[
            { label: "Daily Pilgrims", val: "50k+" },
            { label: "Verified Drivers", val: "1,200+" },
            { label: "Temples Listed", val: "150+" },
            { label: "Traffic Reduced", val: "40%" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-3xl font-bold text-white font-serif">
                {s.val}
              </span>
              <span className="text-xs text-stone-500 uppercase tracking-widest">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FEATURES (MANDALA BG) ================= */}
      <section className="py-28 bg-stone-50 relative overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/50 rounded-full blur-3xl -mr-40 -mt-40"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl -ml-40 -mb-40"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-3">
              Smart Pilgrimage
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">
              Why use Braj Darshan?
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white hover:border-amber-200 transition-all duration-300 group hover:-translate-y-2">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <Map
                  className="text-amber-600 group-hover:text-white"
                  size={32}
                />
              </div>
              <h4 className="text-2xl font-bold text-stone-800 mb-3">
                Divine Routing
              </h4>
              <p className="text-stone-500 leading-relaxed">
                Our algorithm finds the most peaceful paths to temples, avoiding
                commercial traffic and congestion zones.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white hover:border-blue-200 transition-all duration-300 group hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <ShieldCheck
                  className="text-blue-600 group-hover:text-white"
                  size={32}
                />
              </div>
              <h4 className="text-2xl font-bold text-stone-800 mb-3">
                Safety First
              </h4>
              <p className="text-stone-500 leading-relaxed">
                Live tracking for every e-rickshaw ride. Share your location
                with family or administration instantly.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-white hover:border-purple-200 transition-all duration-300 group hover:-translate-y-2">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                <Zap
                  className="text-purple-600 group-hover:text-white"
                  size={32}
                />
              </div>
              <h4 className="text-2xl font-bold text-stone-800 mb-3">
                Instant Booking
              </h4>
              <p className="text-stone-500 leading-relaxed">
                No bargaining. Fixed government-approved rates. Book rides in
                seconds with QR codes or the app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SPLIT SECTION (APP PREVIEW) ================= */}
      <section className="py-24 bg-stone-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
              Your Pocket Guide <br /> to the Divine.
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed max-w-md">
              From temple timings to secret food spots, the Braj Darshan AI
              assistant knows it all. Plan your entire day in minutes.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-800 rounded-full text-amber-400">
                  <Smartphone />
                </div>
                <div>
                  <h5 className="font-bold text-lg">AI Itinerary Planner</h5>
                  <p className="text-sm text-stone-500">
                    Custom schedules based on your time & devotion.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-800 rounded-full text-amber-400">
                  <Star />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Real-time Crowd Status</h5>
                  <p className="text-sm text-stone-500">
                    Know when Banke Bihari is least crowded.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            {/* Abstract Phone Mockup representation */}
            <div className="relative z-10 bg-gradient-to-b from-stone-800 to-black p-4 rounded-[3rem] border-8 border-stone-800 shadow-2xl max-w-sm mx-auto rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1605218427368-35b820a8927e?q=80&w=800"
                alt="App Interface"
                className="rounded-[2rem] opacity-90 hover:opacity-100 transition-opacity"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                    <Map size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Ride to Prem Mandir</p>
                    <p className="text-xs text-white/70">Arriving in 2 mins</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Glow effect behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* ================= QUOTE SECTION ================= */}
      <section className="py-20 bg-amber-500 text-stone-900 text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <Quote className="mx-auto mb-6 opacity-50" size={48} />
          <h2 className="text-2xl md:text-4xl font-serif font-bold italic mb-6">
            "The dust of Vrindavan is more valuable than the wealth of the
            entire universe."
          </h2>
          <p className="font-bold uppercase tracking-widest text-sm opacity-60">
            - Ancient Scripture
          </p>
        </div>
      </section>

      {/* ================= FOOTER (UPDATED) ================= */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Column 1: About */}
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-stone-900">
                  <MapPin size={20} fill="currentColor" />
                </div>
                <span className="text-2xl font-serif font-bold text-white">
                  Braj Darshan
                </span>
              </Link>
              <p className="max-w-md text-sm leading-relaxed opacity-70 mb-6">
                Braj Darshan is a digital initiative dedicated to preserving the
                sanctity of the Braj region while modernizing the pilgrimage
                experience. We bridge the gap between ancient heritage and
                modern convenience, ensuring every devotee's journey is safe,
                organized, and spiritually fulfilling.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="p-2 rounded-full bg-white/5 hover:bg-amber-500 hover:text-stone-900 transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-full bg-white/5 hover:bg-amber-500 hover:text-stone-900 transition-colors"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-full bg-white/5 hover:bg-amber-500 hover:text-stone-900 transition-colors"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-full bg-white/5 hover:bg-amber-500 hover:text-stone-900 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Column 2: Links */}
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/"
                    className="hover:text-amber-500 transition flex items-center gap-2"
                  >
                    <ArrowRight size={12} /> Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/planner"
                    className="hover:text-amber-500 transition flex items-center gap-2"
                  >
                    <ArrowRight size={12} /> Plan Trip
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="hover:text-amber-500 transition flex items-center gap-2"
                  >
                    <ArrowRight size={12} /> Partner with Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin"
                    className="hover:text-amber-500 transition flex items-center gap-2"
                  >
                    <ArrowRight size={12} /> Administration
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact (UPDATED) */}
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">
                Contact Us
              </h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="text-amber-500 mt-0.5 shrink-0"
                  />
                  <span>
                    Krishna Nagar, Mathura,
                    <br />
                    Uttar Pradesh, 281004
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-amber-500 shrink-0" />
                  <a
                    href="tel:+917078105927"
                    className="hover:text-white transition"
                  >
                    +91 70781 05927
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-amber-500 shrink-0" />
                  <a
                    href="mailto:upendrchaturvedi99@gmail.com"
                    className="hover:text-white transition break-all"
                  >
                    upendrchaturvedi99@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-50">
            <p>
              © {new Date().getFullYear()} Braj Darshan. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
