import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const testEmail = async () => {
  console.log("1. Starting Email Test...");
  console.log("   User:", process.env.EMAIL_USER);
  // Don't show the full password, just checking if it exists
  console.log(
    "   Pass:",
    process.env.EMAIL_PASS ? "****Exists****" : "MISSING"
  );

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Spaces in app password are usually fine
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Test Script" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Sending to yourself
      subject: "Braj Darshan Test Mail 🚀",
      text: "If you see this, your email configuration is PERFECT!",
    });

    console.log("✅ SUCCESS! Email sent.");
    console.log("   Message ID:", info.messageId);
  } catch (error) {
    console.log("❌ FAILED. Here is the exact error:");
    console.error(error);
  }
};

testEmail();
