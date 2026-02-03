import express from "express";
import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Complaint from "../models/Complaint.js";
import { protect } from "../middleware/authMiddleware.js";
// 👇 IMPORT THE EMAIL FUNCTION
import { sendBookingConfirmation } from "../utils/sendEmail.js";

const router = express.Router();

// 1. Get All Verified Drivers (Public)
router.get(
  "/drivers",
  protect,
  asyncHandler(async (req, res) => {
    const drivers = await User.find({
      role: "service_provider",
      isApproved: true,
    }).select("-password -documents");
    res.json(drivers);
  })
);

// 2. Add Route (RESTRICTED: Must be Approved)
router.post(
  "/routes",
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
      if (!user.isApproved) {
        res.status(403);
        throw new Error(
          "🚫 Account not approved. Please wait for Admin verification."
        );
      }
      const { from, to, price } = req.body;
      user.availableRoutes.push({ from, to, price });
      await user.save();
      res.status(201).json(user.availableRoutes);
    } else {
      res.status(404);
      throw new Error("User not found");
    }
  })
);

// 3. Delete Route
router.delete(
  "/routes/:routeId",
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
      user.availableRoutes = user.availableRoutes.filter(
        (r) => r._id.toString() !== req.params.routeId
      );
      await user.save();
      res.json(user.availableRoutes);
    }
  })
);

// 4. Rate Driver (With Private Comment)
router.post(
  "/rate/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { satisfaction, comment } = req.body;
    const driver = await User.findById(req.params.id);

    if (driver) {
      // 1. Update Public Score
      if (satisfaction === "satisfied") driver.likes += 1;
      if (satisfaction === "not_satisfied") driver.dislikes += 1;

      // 2. Save Private Comment (If provided)
      if (comment) {
        driver.reviews.push({
          visitorName: req.user.name,
          comment: comment,
          createdAt: new Date(), // Add timestamp
        });
      }

      await driver.save();
      res.json({ likes: driver.likes, dislikes: driver.dislikes });
    } else {
      res.status(404);
      throw new Error("Driver not found");
    }
  })
);

// 5. Report Driver
router.post(
  "/report/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { reason } = req.body;
    const providerId = req.params.id;
    if (!reason) {
      res.status(400);
      throw new Error("Reason required");
    }

    await Complaint.create({
      visitor: req.user._id,
      provider: providerId,
      reason: reason,
    });
    res.status(201).json({ message: "Complaint Registered" });
  })
);

// 6. Get My Complaints (For Provider)
router.get(
  "/complaints/my",
  protect,
  asyncHandler(async (req, res) => {
    const complaints = await Complaint.find({ provider: req.user._id });
    res.json(complaints);
  })
);

// ✨ 7. Update Profile (SECURE VERSION)
router.put(
  "/profile",
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
      user.phone = req.body.phone || user.phone;

      if (!user.isApproved) {
        user.vehicleNumber = req.body.vehicleNumber || user.vehicleNumber;
        user.serviceType = req.body.serviceType || user.serviceType;
      }

      const updatedUser = await user.save();

      res.json({
        ...updatedUser._doc,
        token: req.headers.authorization.split(" ")[1],
      });
    } else {
      res.status(404);
      throw new Error("User not found");
    }
  })
);

// ============================================================
// 8. BOOK DRIVER (UPDATED WITH PDF EMAIL 📧)
// ============================================================
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    // 1. Get Details from Frontend
    const { providerId, amount, source, destination, date } = req.body;

    // 2. Create Booking
    const booking = await Booking.create({
      visitor: req.user._id,
      provider: providerId,
      amount: amount || 500, // Save amount if passed, else default
      source: source || "Current Location",
      destination: destination || "Vrindavan Tour",
      date: date || new Date().toISOString(),
    });

    // 3. Fetch Driver Details (Name & Vehicle) for the PDF
    const driver = await User.findById(providerId);

    if (booking && driver) {
      // ✨ 4. Send Beautiful PDF Receipt
      sendBookingConfirmation(
        req.user.email, // Visitor Email
        req.user.name, // Visitor Name
        {
          bookingId: booking._id,
          driverName: driver.name,
          vehicleNo: driver.vehicleNumber || "UP-85-XXXX",
          price: amount || 500,
          source: source || "Current Location",
          destination: destination || "Vrindavan Tour",
          date: date || new Date().toISOString(),
          time: new Date().toLocaleTimeString(),
        }
      );

      res.status(201).json(booking);
    } else {
      res.status(400);
      throw new Error("Invalid booking data");
    }
  })
);

// 9. Get My Bookings
router.get(
  "/my",
  protect,
  asyncHandler(async (req, res) => {
    let bookings;
    if (req.user.role === "service_provider") {
      bookings = await Booking.find({ provider: req.user._id }).populate(
        "visitor",
        "name phone"
      );
    } else {
      bookings = await Booking.find({ visitor: req.user._id }).populate(
        "provider",
        "name phone vehicleNumber serviceType"
      );
    }
    res.json(bookings);
  })
);

// 10. Get My Live Stats
router.get(
  "/my-stats",
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select(
      "name email phone vehicleNumber serviceType isApproved likes dislikes reviews availableRoutes"
    );

    if (user) {
      res.json(user);
    } else {
      res.status(404);
      throw new Error("User not found");
    }
  })
);

export default router;
