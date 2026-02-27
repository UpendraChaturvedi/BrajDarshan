
import mongoose from "mongoose";

const bookingSchema = mongoose.Schema(
  {
    visitor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    provider: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    source: { type: String, required: true },
    destination: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, default: "Confirmed" },
    date: { type: Date, default: Date.now },

    paymentMethod: { type: String, enum: ["Cash", "Online"], default: "Cash" },
    isPaid: { type: Boolean, default: false },
    paymentId: { type: String, default: null }, 

    // 👇 ADDED THIS LINE: Stores the 4-digit PIN
    rideOtp: { type: String },

    liveLocation: {
      latitude: { type: Number },
      longitude: { type: Number },
      lastUpdated: { type: Date },
    },
    isSharingLocation: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);