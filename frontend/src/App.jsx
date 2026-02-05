// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";

// // 👇 Import the Gatekeeper
// import ProtectedRoute from "./components/ProtectedRoute";

// // Pages
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Planner from "./pages/Planner";
// import AdminDashboard from "./pages/AdminDashboard";
// import ProviderDashboard from "./pages/ProviderDashboard";
// import Guide from "./pages/Guide";

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <Routes>
//           {/* --- 🟢 PUBLIC ROUTES (Accessible by anyone) --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* --- 🔒 PROTECTED ROUTES (Must be logged in) --- */}

//           {/* Planner: Open to Visitors, Drivers, and Admins */}
//           <Route
//             path="/planner"
//             element={
//               <ProtectedRoute
//                 allowedRoles={["visitor", "service_provider", "admin"]}
//               >
//                 <Planner />
//               </ProtectedRoute>
//             }
//           />

//           {/* Guide: Open to Visitors, Drivers, and Admins */}
//           <Route
//             path="/guide"
//             element={
//               <ProtectedRoute
//                 allowedRoles={["visitor", "service_provider", "admin"]}
//               >
//                 <Guide />
//               </ProtectedRoute>
//             }
//           />

//           {/* Provider Dashboard: Only for Drivers & Admins */}
//           <Route
//             path="/provider"
//             element={
//               <ProtectedRoute allowedRoles={["service_provider", "admin"]}>
//                 <ProviderDashboard />
//               </ProtectedRoute>
//             }
//           />

//           {/* Admin Dashboard: STRICTLY for Admins only */}
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute allowedRoles={["admin"]}>
//                 <AdminDashboard />
//               </ProtectedRoute>
//             }
//           />

//           {/* Default Redirect: If route not found, go Home */}
//           <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Planner from "./pages/Planner";
import AdminDashboard from "./pages/AdminDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import Guide from "./pages/Guide";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* --- 🟢 PUBLIC ROUTES --- */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* --- 🔒 PROTECTED ROUTES --- */}

          {/* 1. Planner & Guide: STRICTLY for Visitors Only */}
          {/* If an Admin or Driver tries to go here, they will be redirected to Home */}
          <Route
            path="/planner"
            element={
              <ProtectedRoute allowedRoles={["visitor"]}>
                <Planner />
              </ProtectedRoute>
            }
          />
          <Route
            path="/guide"
            element={
              <ProtectedRoute allowedRoles={["visitor"]}>
                <Guide />
              </ProtectedRoute>
            }
          />

          {/* 2. Provider Dashboard: Only for Drivers */}
          <Route
            path="/provider"
            element={
              <ProtectedRoute allowedRoles={["service_provider"]}>
                <ProviderDashboard />
              </ProtectedRoute>
            }
          />

          {/* 3. Admin Dashboard: Only for Admins */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Default Redirect */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;