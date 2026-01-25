// import asyncHandler from "express-async-handler";
// import User from "../models/User.js";
// import jwt from "jsonwebtoken";

// // Helper to generate JWT Token
// const generateToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_SECRET || "secret", {
//     expiresIn: "30d",
//   });
// };

// // @desc    Auth user & get token
// // @route   POST /api/auth/login
// const authUser = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });

//   if (user && (await user.matchPassword(password))) {
//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       isAdmin: user.isAdmin,
//       token: generateToken(user._id),
//     });
//   } else {
//     res.status(401);
//     throw new Error("Invalid email or password");
//   }
// });

// // @desc    Register a new user
// // @route   POST /api/auth
// const registerUser = asyncHandler(async (req, res) => {
//   const { name, email, password } = req.body;
//   const userExists = await User.findOne({ email });

//   if (userExists) {
//     res.status(400);
//     throw new Error("User already exists");
//   }

//   const user = await User.create({ name, email, password });

//   if (user) {
//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       isAdmin: user.isAdmin,
//       token: generateToken(user._id),
//     });
//   } else {
//     res.status(400);
//     throw new Error("Invalid user data");
//   }
// });

// export { authUser, registerUser };
import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import sendWelcomeEmail from "../utils/sendEmail.js"; // ✨ 1. Import Email Service

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret", {
    expiresIn: "1d", // ✨ 2. CHANGED: Token expires in 1 Day (24h)
  });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role, // ✨ Added Role (for redirection)
      isApproved: user.isApproved, // ✨ Added Approval Status
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// @desc    Register a new user
// @route   POST /api/auth
const registerUser = asyncHandler(async (req, res) => {
  // ✨ 3. Added 'role' and 'adminSecret' to inputs
  const { name, email, password, role, adminSecret } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // ✨ 4. SECURITY: Check Admin Secret Code
  if (role === "admin") {
    if (adminSecret !== process.env.ADMIN_SECRET) {
      res.status(403);
      throw new Error("⛔ Invalid Admin Secret Code! Access Denied.");
    }
  }

  // ✨ 5. Create User with Role (Default to 'visitor')
  const user = await User.create({
    name,
    email,
    password,
    role: role || "visitor",
  });

  if (user) {
    // ✨ 6. Send Welcome Email (Non-blocking)
    await sendWelcomeEmail(user.email, user.name, user.role);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role, // ✨ Send Role back
      isApproved: user.isApproved, // ✨ Send Status back
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

export { authUser, registerUser };