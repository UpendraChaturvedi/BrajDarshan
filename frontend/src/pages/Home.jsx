import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { ArrowRight } from "lucide-react";

const Home = () => {
  return (
    <>
      <Navbar />
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1561585860-239c05e5520c?q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-braj-50"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4 mt-16">
          <span className="inline-block py-1 px-3 rounded-full bg-braj-500/20 border border-braj-400 text-braj-300 font-semibold text-sm mb-4 backdrop-blur-sm">
            ✨ Smart Pilgrimage Management
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Experience Braj <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-braj-300 to-yellow-300">
              Without the Chaos
            </span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Plan temple runs, manage transport services, or administer the
            city's flow.
          </p>
          <Link to="/register">
            <button className="px-8 py-4 text-lg font-bold text-white bg-braj-600 rounded-full hover:bg-braj-700 shadow-2xl shadow-braj-500/50 hover:scale-105 transition flex items-center gap-2 mx-auto">
              Get Started <ArrowRight />
            </button>
          </Link>
        </div>
      </section>
    </>
  );
};
export default Home;
