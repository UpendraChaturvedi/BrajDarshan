import mongoose from "mongoose";

const bookingSchema = mongoose.Schema(
  {
    visitor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // 👇 ADDED: Critical for Planner to show route
    source: { type: String, required: true },
    destination: { type: String, required: true },

    // 👇 ADDED: Critical for Planner to show price
    amount: { type: Number, required: true },

    status: { type: String, default: "Confirmed" },

    // 👇 RENAMED: Changed 'travelDate' to 'date' to match your Frontend code (b.date)
    date: { type: Date, default: Date.now },

    // --- LIVE TRACKING ---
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
