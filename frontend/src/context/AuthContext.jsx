import React, { createContext, useState, useEffect } from "react";
// REMOVED: import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // REMOVED: const navigate = useNavigate();

  // --- 1. SAFE LOAD: Check browser memory on startup ---
  useEffect(() => {
    const userInfo = localStorage.getItem("user"); // Make sure this key matches what you use everywhere ("user" or "userInfo")

    if (userInfo) {
      try {
        const parsedUser = JSON.parse(userInfo);
        setUser(parsedUser);
      } catch (error) {
        console.error("Corrupt login data found. Clearing...", error);
        localStorage.removeItem("user");
        setUser(null);
      }
    }
  }, []);

  // --- 2. LOGIN / UPDATE: Save to browser memory ---
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));

    // ❌ REMOVED: navigate("/planner");
    // We removed the redirect here so "Save Changes" won't kick you out.
    // The Login page handles the redirect now.
  };

  // --- 3. LOGOUT: Clear browser memory ---
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    // ❌ REMOVED: navigate("/login");
    // You can handle redirect in the Navbar or component calling logout
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
