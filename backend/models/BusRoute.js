import mongoose from "mongoose";

const busRouteSchema = mongoose.Schema(
  {
    routeNumber: { type: String, required: true },
    startPoint: String,
    endPoint: String,
    frequency: String,
    ticketPrice: Number,
    type: { type: String, enum: ["govt", "private"], default: "govt" },
  },
  { timestamps: true }
);

export default mongoose.model("BusRoute", busRouteSchema);
