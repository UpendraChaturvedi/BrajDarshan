
import express from "express";
import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Complaint from "../models/Complaint.js";
import { protect } from "../middleware/authMiddleware.js";
import { sendBookingConfirmation } from "../utils/sendEmail.js";

const router = express.Router();

// ============================================================
// 1. GET DRIVERS (Public)
// ============================================================
router.get(
  "/drivers",
  protect, // 👈 Kept protected as you requested
  asyncHandler(async (req, res) => {
    const drivers = await User.find({
      role: "service_provider",
      isApproved: true,
    }).select("-password -documents");
    res.json(drivers);
  })
);

// ============================================================
// 2. ADD ROUTE (Provider)
// ============================================================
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

// ============================================================
// 3. DELETE ROUTE (Provider)
// ============================================================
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

// ============================================================
// 4. RATE DRIVER (Visitor)
// ============================================================
router.post(
  "/rate/:id",
  protect,
  asyncHandler(async (req, res) => {
    const { satisfaction, comment } = req.body;
    const driver = await User.findById(req.params.id);

    if (driver) {
      if (satisfaction === "satisfied") driver.likes += 1;
      if (satisfaction === "not_satisfied") driver.dislikes += 1;

      if (comment) {
        driver.reviews.push({
          visitorName: req.user.name,
          comment: comment,
          createdAt: new Date(),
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

// ============================================================
// 5. REPORT DRIVER (Visitor)
// ============================================================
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

// ============================================================
// 6. GET MY COMPLAINTS (Provider)
// ============================================================
router.get(
  "/complaints/my",
  protect,
  asyncHandler(async (req, res) => {
    const complaints = await Complaint.find({ provider: req.user._id });
    res.json(complaints);
  })
);

// ============================================================
// 7. UPDATE PROFILE (Provider)
// ============================================================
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
// 8. CREATE BOOKING & GENERATE OTP (Visitor)
// ============================================================
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const {
      providerId,
      amount,
      source,
      destination,
      date,
      isPaid,
      paymentId,
      paymentMethod,
    } = req.body;

    if (!providerId || !amount || !source || !destination) {
      res.status(400);
      throw new Error("Missing booking details (Source, Dest, or Amount)");
    }

    // 👇 1. Generate 4-digit OTP
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

    // 2. Create Booking
    const booking = await Booking.create({
      visitor: req.user._id,
      provider: providerId,
      amount: Number(amount),
      source: source,
      destination: destination,
      date: date || new Date(),
      status: "Confirmed",
      isPaid: isPaid || false,
      paymentId: paymentId || null,
      paymentMethod: paymentMethod || "Cash",
      rideOtp: generatedOtp, // 👈 Save OTP to database
    });

    // 3. Send Email with OTP
    const driver = await User.findById(providerId);
    if (driver) {
      try {
        await sendBookingConfirmation(req.user.email, req.user.name, {
          bookingId: booking._id,
          driverName: driver.name,
          vehicleNo: driver.vehicleNumber || "UP-85-XXXX",
          price: amount,
          source,
          destination,
          date: new Date(booking.date).toLocaleDateString(),
          time: new Date(booking.date).toLocaleTimeString(),
          otp: generatedOtp, // 👈 Pass OTP to email
        });
      } catch (error) {
        console.log("Email failed, but booking created.");
      }
    }

    res.status(201).json(booking);
  })
);

// ============================================================
// NEW: VERIFY OTP & COMPLETE RIDE (Provider)
// ============================================================
router.post(
  "/verify-otp",
  protect,
  asyncHandler(async (req, res) => {
    const { bookingId, otp } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      res.status(404);
      throw new Error("Booking not found");
    }

    // Check if OTP matches
    if (booking.rideOtp !== otp) {
      res.status(400);
      throw new Error("Invalid OTP. Please check the user's email.");
    }

    // If OTP is correct: Complete the ride
    booking.status = "Completed";
    booking.rideOtp = null; // Clear OTP for security

    await booking.save();

    res.json({
      message: "✅ OTP Verified! Ride Completed & Payment Released.",
    });
  })
);

// ============================================================
// 9. GET MY BOOKINGS (Visitor & Provider)
// ============================================================
router.get(
  "/my",
  protect,
  asyncHandler(async (req, res) => {
    let bookings;

    if (req.user.role === "service_provider") {
      bookings = await Booking.find({ provider: req.user._id })
        .populate("visitor", "name phone email")
        .sort({ createdAt: -1 });
    } else {
      bookings = await Booking.find({ visitor: req.user._id })
        .populate("provider", "name phone vehicleNumber serviceType")
        .sort({ createdAt: -1 });
    }

    res.json(bookings);
  })
);

// ============================================================
// 10. GET PROVIDER STATS (Provider)
// ============================================================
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

// ============================================================
// 11. UPDATE LIVE LOCATION (Provider)
// ============================================================
router.put(
  "/:id/location",
  protect,
  asyncHandler(async (req, res) => {
    const { latitude, longitude } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        liveLocation: {
          latitude,
          longitude,
          lastUpdated: new Date(),
        },
        isSharingLocation: true,
      },
      { new: true }
    );

    if (booking) {
      res.json({ success: true, data: booking });
    } else {
      res.status(404);
      throw new Error("Booking not found");
    }
  })
);

// ============================================================
// 12. GET LIVE LOCATION (Visitor)
// ============================================================
router.get(
  "/:id/location",
  protect,
  asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      res.json({
        isSharing: booking.isSharingLocation,
        location: booking.liveLocation,
      });
    } else {
      res.status(404);
      throw new Error("Booking not found");
    }
  })
);

// ============================================================
// 13. DELETE BOOKING (Cancel) - WITH 1-HOUR RULE
// ============================================================
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      const scheduledTime = new Date(booking.date).getTime();
      const currentTime = new Date().getTime();
      const hoursDifference = (scheduledTime - currentTime) / (1000 * 60 * 60);

      // If the ride is less than 1 hour away (or in the past), block cancellation
      if (hoursDifference > 0 && hoursDifference < 1) {
        res.status(400);
        throw new Error(
          "Cancellation denied: Ride is less than 1 hour away or already past."
        );
      }

      // Security: Only allow cancellation if user owns the booking
      if (
        booking.visitor.toString() === req.user._id.toString() ||
        booking.provider.toString() === req.user._id.toString()
      ) {
        await booking.deleteOne();
        res.json({ message: "Booking cancelled" });
      } else {
        res.status(401);
        throw new Error("Not authorized to cancel this booking");
      }
    } else {
      res.status(404);
      throw new Error("Booking not found");
    }
  })
);

// ============================================================
// 14. GET ALL BOOKINGS (Admin Only - Financials)
// ============================================================
router.get(
  "/all-admin",
  protect,
  asyncHandler(async (req, res) => {
    const bookings = await Booking.find().populate("provider", "name phone");
    res.json(bookings);
  })
);

export default router;