// import React, { useContext, useState, useEffect, useRef } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import {
//   MapPin,
//   LogOut,
//   LayoutDashboard,
//   ChevronDown,
//   User,
//   Menu,
//   X,
//   ArrowRight,
// } from "lucide-react";
// import AuthContext from "../context/AuthContext";

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const dropdownRef = useRef(null);

//   // --- 🛡️ SAFETY CHECKS (Prevents the Crash) ---
//   // If user.name is missing, fallback to "User"
//   const safeName = user?.name || "User";
//   const safeEmail = user?.email || "";
//   const safeRole = user?.role ? user.role.replace("_", " ") : "Member";
//   // Safely get the first letter (or 'U' if name is empty)
//   const safeInitial =
//     safeName.length > 0 ? safeName.charAt(0).toUpperCase() : "U";
//   const safeFirstName = safeName.split(" ")[0];

//   // Handle Scroll Effect
//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Close dropdown on outside click
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleLogout = () => {
//     logout();
//     setDropdownOpen(false);
//     navigate("/login");
//   };

//   const getDashboardLink = () => {
//     if (user?.role === "admin") return "/admin";
//     if (user?.role === "service_provider") return "/provider";
//     return "/planner";
//   };

//   const NavLink = ({ to, label }) => {
//     const isActive = location.pathname === to;
//     return (
//       <Link
//         to={to}
//         className={`relative text-sm font-bold transition-colors duration-300 ${
//           isActive ? "text-orange-600" : "text-slate-600 hover:text-slate-900"
//         }`}
//       >
//         {label}
//         {isActive && (
//           <span className="absolute -bottom-4 left-0 right-0 h-[3px] bg-orange-600 rounded-t-full"></span>
//         )}
//       </Link>
//     );
//   };

//   return (
//     <>
//       <nav
//         className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
//           isScrolled
//             ? "bg-white/80 backdrop-blur-xl border-slate-200/50 shadow-sm py-3"
//             : "bg-white/60 backdrop-blur-lg border-transparent py-4"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
//           {/* 1. Logo Section */}
//           <Link to="/" className="flex items-center gap-2.5 group">
//             <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/20 transition-transform group-hover:scale-105 group-hover:rotate-3">
//               <MapPin size={20} fill="currentColor" />
//             </div>
//             <div className="flex flex-col">
//               <span className="font-serif text-xl font-bold text-slate-900 leading-none tracking-tight">
//                 Braj Darshan
//               </span>
//               <span className="text-[10px] uppercase font-bold text-orange-600 tracking-widest">
//                 Official Guide
//               </span>
//             </div>
//           </Link>

//           {/* 2. Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-8">
//             <NavLink to="/" label="Home" />
//             <NavLink to="/planner" label="Plan Yatra" />
//             <NavLink to="/about" label="About" />
//           </div>

//           {/* 3. Right Actions (User Profile / Login) */}
//           <div className="flex items-center gap-4">
//             {user ? (
//               <div className="relative" ref={dropdownRef}>
//                 <button
//                   onClick={() => setDropdownOpen(!dropdownOpen)}
//                   className={`flex items-center gap-3 pl-1 pr-3 py-1 rounded-full border transition-all duration-300 ${
//                     dropdownOpen
//                       ? "bg-slate-100 border-slate-300"
//                       : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
//                   }`}
//                 >
//                   <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-md ring-2 ring-white">
//                     {/* 👇 Using Safe Initial */}
//                     {safeInitial}
//                   </div>
//                   <div className="hidden sm:block text-left">
//                     <p className="text-xs font-bold text-slate-800 leading-none">
//                       {/* 👇 Using Safe First Name */}
//                       {safeFirstName}
//                     </p>
//                     <p className="text-[10px] font-medium text-slate-500 capitalize">
//                       {safeRole}
//                     </p>
//                   </div>
//                   <ChevronDown
//                     size={14}
//                     className={`text-slate-400 transition-transform duration-300 ${
//                       dropdownOpen ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 {/* Dropdown Menu */}
//                 {dropdownOpen && (
//                   <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 origin-top-right">
//                     <div className="px-5 py-4 bg-slate-50/50 border-b border-slate-100">
//                       <p className="text-sm font-bold text-slate-900">
//                         {safeName}
//                       </p>
//                       <p className="text-xs text-slate-500 mt-0.5">
//                         {safeEmail}
//                       </p>
//                     </div>
//                     <div className="p-2 space-y-1">
//                       <Link
//                         to={getDashboardLink()}
//                         onClick={() => setDropdownOpen(false)}
//                         className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-700 rounded-xl hover:bg-orange-50 hover:text-orange-700 transition-colors"
//                       >
//                         <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg">
//                           <LayoutDashboard size={16} />
//                         </div>
//                         Dashboard
//                       </Link>
//                       <div className="h-px bg-slate-100 my-1 mx-2"></div>
//                       <button
//                         onClick={handleLogout}
//                         className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-red-600 rounded-xl hover:bg-red-50 transition-colors text-left"
//                       >
//                         <div className="p-1.5 bg-red-100 text-red-600 rounded-lg">
//                           <LogOut size={16} />
//                         </div>
//                         Sign Out
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <Link to="/login">
//                 <button className="group relative overflow-hidden bg-slate-900 text-white px-7 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-slate-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
//                   <span className="relative z-10 flex items-center gap-2">
//                     Login{" "}
//                     <ArrowRight
//                       size={16}
//                       className="group-hover:translate-x-1 transition-transform"
//                     />
//                   </span>
//                   <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                 </button>
//               </Link>
//             )}

//             {/* Mobile Menu Toggle */}
//             <button
//               className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
//               onClick={() => setMobileMenuOpen(true)}
//             >
//               <Menu size={24} />
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* --- MOBILE MENU OVERLAY --- */}
//       <div
//         className={`fixed inset-0 z-[60] bg-white transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
//           mobileMenuOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <div className="flex justify-between items-center p-6 border-b border-slate-100">
//           <span className="text-xl font-serif font-bold text-slate-900">
//             Menu
//           </span>
//           <button
//             onClick={() => setMobileMenuOpen(false)}
//             className="p-2 rounded-full bg-slate-50 hover:bg-slate-100 transition"
//           >
//             <X size={24} className="text-slate-600" />
//           </button>
//         </div>

//         <div className="flex flex-col p-8 gap-6">
//           <Link
//             to="/"
//             onClick={() => setMobileMenuOpen(false)}
//             className="text-2xl font-bold text-slate-800 hover:text-orange-600 transition"
//           >
//             Home
//           </Link>
//           <Link
//             to="/planner"
//             onClick={() => setMobileMenuOpen(false)}
//             className="text-2xl font-bold text-slate-800 hover:text-orange-600 transition"
//           >
//             Plan Yatra
//           </Link>
//           <Link
//             to="/about"
//             onClick={() => setMobileMenuOpen(false)}
//             className="text-2xl font-bold text-slate-800 hover:text-orange-600 transition"
//           >
//             About
//           </Link>

//           {!user && (
//             <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
//               <button className="w-full mt-8 bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-xl">
//                 Login / Join
//               </button>
//             </Link>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;




import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  MapPin,
  LogOut,
  LayoutDashboard,
  ChevronDown,
  User,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  // --- 🛡️ SAFETY VARIABLES (Prevents "charAt undefined" crash) ---
  const safeName = user?.name || "User";
  const safeEmail = user?.email || "";
  const safeRole = user?.role ? user.role.replace("_", " ") : "Member";
  const safeInitial =
    safeName.length > 0 ? safeName.charAt(0).toUpperCase() : "U";
  const safeFirstName = safeName.split(" ")[0];

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/login");
  };

  const getDashboardLink = () => {
    if (user?.role === "admin") return "/admin";
    if (user?.role === "service_provider") return "/provider";
    return "/planner";
  };

  const NavLink = ({ to, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`relative text-sm font-bold transition-colors duration-300 ${
          isActive ? "text-orange-600" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {label}
        {isActive && (
          <span className="absolute -bottom-4 left-0 right-0 h-[3px] bg-orange-600 rounded-t-full"></span>
        )}
      </Link>
    );
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl border-slate-200/50 shadow-sm py-3"
            : "bg-white/60 backdrop-blur-lg border-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* 1. Logo Section */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/20 transition-transform group-hover:scale-105 group-hover:rotate-3">
              <MapPin size={20} fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold text-slate-900 leading-none tracking-tight">
                Braj Darshan
              </span>
              <span className="text-[10px] uppercase font-bold text-orange-600 tracking-widest">
                Official Guide
              </span>
            </div>
          </Link>

          {/* 2. Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" label="Home" />
            <NavLink to="/planner" label="Plan Yatra" />
            <NavLink to="/about" label="About" />
          </div>

          {/* 3. Right Actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center gap-3 pl-1 pr-3 py-1 rounded-full border transition-all duration-300 ${
                    dropdownOpen
                      ? "bg-slate-100 border-slate-300"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-md ring-2 ring-white">
                    {safeInitial}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-slate-800 leading-none">
                      {safeFirstName}
                    </p>
                    <p className="text-[10px] font-medium text-slate-500 capitalize">
                      {safeRole}
                    </p>
                  </div>
                  <ChevronDown
                    size={14}
                    className={`text-slate-400 transition-transform duration-300 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 origin-top-right">
                    <div className="px-5 py-4 bg-slate-50/50 border-b border-slate-100">
                      <p className="text-sm font-bold text-slate-900">
                        {safeName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {safeEmail}
                      </p>
                    </div>
                    <div className="p-2 space-y-1">
                      <Link
                        to={getDashboardLink()}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-700 rounded-xl hover:bg-orange-50 hover:text-orange-700 transition-colors"
                      >
                        <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg">
                          <LayoutDashboard size={16} />
                        </div>
                        Dashboard
                      </Link>
                      <div className="h-px bg-slate-100 my-1 mx-2"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-red-600 rounded-xl hover:bg-red-50 transition-colors text-left"
                      >
                        <div className="p-1.5 bg-red-100 text-red-600 rounded-lg">
                          <LogOut size={16} />
                        </div>
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login">
                <button className="group relative overflow-hidden bg-slate-900 text-white px-7 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-slate-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                  <span className="relative z-10 flex items-center gap-2">
                    Login{" "}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>
            )}

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] bg-white transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <span className="text-xl font-serif font-bold text-slate-900">
            Menu
          </span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-full bg-slate-50 hover:bg-slate-100 transition"
          >
            <X size={24} className="text-slate-600" />
          </button>
        </div>
        <div className="flex flex-col p-8 gap-6">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold text-slate-800 hover:text-orange-600 transition"
          >
            Home
          </Link>
          <Link
            to="/planner"
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold text-slate-800 hover:text-orange-600 transition"
          >
            Plan Yatra
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold text-slate-800 hover:text-orange-600 transition"
          >
            About
          </Link>
          {!user && (
            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full mt-8 bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-xl">
                Login / Join
              </button>
            </Link>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
