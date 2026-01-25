import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["visitor", "admin", "service_provider",],
      default: "visitor",
    },

    // Driver Specifics
    isApproved: { type: Boolean, default: false },
    phone: { type: String, default: "" },
    vehicleNumber: { type: String, default: "" },
    serviceType: { type: String, default: "E-Rickshaw" },

    availableRoutes: [
      {
        from: { type: String, required: true },
        to: { type: String, required: true },
        price: { type: Number, required: true },
      },
    ],

    // ✨ PUBLIC RATINGS
    likes: { type: Number, default: 0 },
    dislikes: { type: Number, default: 0 },

    // ✨ PRIVATE REVIEWS (Visible only to Admin/Driver)
    reviews: [
      {
        visitorName: { type: String },
        comment: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
