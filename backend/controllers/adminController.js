import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import BusRoute from "../models/BusRoute.js";
import Complaint from "../models/Complaint.js";
import Booking from "../models/Booking.js"; // ✨ Imported Booking for Cascade Delete

// 1. Get All Providers
const getProviders = asyncHandler(async (req, res) => {
  const providers = await User.find({ role: "service_provider" }).select(
    "-password"
  );
  res.json(providers);
});

// 2. Toggle Approval Status
const toggleApproval = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.isApproved = !user.isApproved;
    const updatedUser = await user.save();
    res.json(updatedUser);
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

// 3. Add Govt Bus Route
const addBusRoute = asyncHandler(async (req, res) => {
  const route = await BusRoute.create(req.body);
  res.status(201).json(route);
});

// 4. Get Govt Bus Routes
const getBusRoutes = asyncHandler(async (req, res) => {
  const routes = await BusRoute.find({});
  res.json(routes);
});

// 5. Get Dashboard Stats
const getStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments({ role: "visitor" });
  const totalProviders = await User.countDocuments({
    role: "service_provider",
  });
  const pendingProviders = await User.countDocuments({
    role: "service_provider",
    isApproved: false,
  });
  res.json({ totalUsers, totalProviders, pendingProviders });
});

// 6. Delete Provider (✨ CASCADE DELETE FIX)
const deleteProvider = asyncHandler(async (req, res) => {
  const userId = req.params.id;
  const user = await User.findById(userId);

  if (user) {
    // A. Delete the User
    await User.deleteOne({ _id: userId });

    // B. Delete related Bookings (So visitors don't see broken cards)
    await Booking.deleteMany({ provider: userId });

    // C. Delete related Complaints
    await Complaint.deleteMany({ provider: userId });

    res.json({ message: "Provider and all related data removed" });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

// 7. Delete Bus Route
const deleteBusRoute = asyncHandler(async (req, res) => {
  await BusRoute.deleteOne({ _id: req.params.id });
  res.json({ message: "Bus route deleted" });
});

// 8. Get All Complaints
const getComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({})
    .populate("visitor", "name email")
    .populate("provider", "name vehicleNumber");
  res.json(complaints);
});

// 9. Resolve (Delete) Complaint
const deleteComplaint = asyncHandler(async (req, res) => {
  await Complaint.findByIdAndDelete(req.params.id);
  res.json({ message: "Complaint Resolved" });
});

export {
  getProviders,
  toggleApproval,
  addBusRoute,
  getBusRoutes,
  getStats,
  deleteProvider,
  deleteBusRoute,
  getComplaints,
  deleteComplaint,
};
