import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import BusRoute from "../models/BusRoute.js";
import Complaint from "../models/Complaint.js";
import Booking from "../models/Booking.js";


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

// --- GUIDE CONTROLLERS ---
const getGuides = asyncHandler(async (req, res) => {
  const guides = await Guide.find({});
  res.json(guides);
});

const approveGuide = asyncHandler(async (req, res) => {
  const guide = await Guide.findById(req.params.id);
  if (guide) {
    guide.isApproved = true;
    await guide.save();
    res.json(guide);
  } else {
    res.status(404);
    throw new Error("Guide not found");
  }
});

const deleteGuide = asyncHandler(async (req, res) => {
  await Guide.deleteOne({ _id: req.params.id });
  res.json({ message: "Guide deleted" });
});

// 3. Add Govt Bus Route (UPDATED 🚌)
const addBusRoute = asyncHandler(async (req, res) => {
  // Now extracting busNumber instead of routeNumber
  const { busNumber, startPoint, endPoint, ticketPrice, frequency } = req.body;

  const route = await BusRoute.create({
    busNumber,
    startPoint,
    endPoint,
    ticketPrice,
    frequency,
  });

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

// 6. Delete Provider
const deleteProvider = asyncHandler(async (req, res) => {
  const userId = req.params.id;
  const user = await User.findById(userId);

  if (user) {
    await User.deleteOne({ _id: userId });
    await Booking.deleteMany({ provider: userId });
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
  getGuides,
  approveGuide,
  deleteGuide,
  addBusRoute,
  getBusRoutes,
  getStats,
  deleteProvider,
  deleteBusRoute,
  getComplaints,
  deleteComplaint,
};
