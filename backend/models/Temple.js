// import mongoose from "mongoose";

// const templeSchema = mongoose.Schema({
//   name: { type: String, required: true },
//   lat: { type: Number, required: true },
//   lng: { type: Number, required: true },
//   baseTime: { type: Number, required: true, default: 30 },
//   cost: { type: Number, default: 0 },
//   description: String,
// });

// export default mongoose.model("Temple", templeSchema);
import mongoose from "mongoose";

const templeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    baseTime: { type: Number, default: 30 },
    cost: { type: Number, default: 0 },

    // NEW
    source: {
      type: String,
      enum: ["admin", "osm"],
      default: "admin",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Temple", templeSchema);
