import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";
import User from "../models/User.js"; // 👈 Need this to get Driver Name
import { sendBookingConfirmation } from "../utils/sendEmail.js"; // 👈 Import the function

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { providerId, amount, source, destination, date } = req.body;

  // 1. Create Booking in DB
  const booking = await Booking.create({
    user: req.user._id,
    provider: providerId,
    amount,
    source,
    destination,
    date,
    status: "confirmed", // Auto-confirm for now
  });

  // 2. Fetch Driver Details from DB (CRITICAL STEP)
  // We need the driver's name and vehicle info for the PDF
  const driver = await User.findById(providerId);

  if (booking && driver) {
    // 3. Send PDF Email in Background 📧
    // We don't await this so the UI response is instant
    sendBookingConfirmation(
      req.user.email, // User's Email
      req.user.name, // User's Name
      {
        bookingId: booking._id,
        driverName: driver.name,
        vehicleNo: driver.vehicleNumber || "UP-85-XXXX",
        price: amount,
        source: source,
        destination: destination,
        date: date,
        time: new Date().toLocaleTimeString(),
      }
    );

    res.status(201).json(booking);
  } else {
    res.status(400);
    throw new Error("Invalid booking data");
  }
});

// ... (keep other controllers like getBookings) ...

export { createBooking };
