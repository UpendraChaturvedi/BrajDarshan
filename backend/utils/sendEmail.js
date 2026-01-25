import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ============================================================
// 1. WELCOME EMAIL (The Beautiful One You Designed) 🌸
// ============================================================
const sendWelcomeEmail = async (email, name, role) => {
  try {
    const emailContent = `
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      body { margin: 0; padding: 0; background-color: #fff7ed; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
      .container { width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); border: 1px solid #fed7aa; }
      .hero-image { width: 100%; height: 250px; background-image: url('https://images.unsplash.com/photo-1583134993393-07aa230888f9?q=80&w=1171&auto=format&fit=crop'); background-size: cover; background-position: center; position: relative; }
      .hero-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.8)); }
      .hero-text { position: absolute; bottom: 30px; width: 100%; text-align: center; color: white; }
      .hero-title { font-family: 'Georgia', serif; font-size: 36px; margin: 0; text-shadow: 0 2px 4px rgba(0,0,0,0.4); }
      .hero-subtitle { font-size: 14px; letter-spacing: 2px; text-transform: uppercase; color: #fed7aa; margin-top: 5px; font-weight: 600; }
      .accent-bar { height: 4px; background: linear-gradient(90deg, #f97316, #ea580c); width: 100%; }
      .content { padding: 40px 30px; text-align: center; color: #374151; }
      .icon { font-size: 48px; margin-bottom: 20px; display: inline-block; }
      .welcome-header { font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 15px; }
      .welcome-text { font-size: 16px; line-height: 1.6; color: #4b5563; margin-bottom: 25px; }
      .role-badge { display: inline-block; background-color: #fff7ed; border: 1px dashed #f97316; padding: 10px 20px; border-radius: 8px; color: #c2410c; font-weight: bold; font-size: 14px; margin-bottom: 30px; }
      .cta-button { background-color: #ea580c; color: white; padding: 16px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 4px 10px rgba(234, 88, 12, 0.3); transition: all 0.3s ease; }
      .features-grid { display: table; width: 100%; margin-top: 40px; border-top: 1px solid #fed7aa; padding-top: 20px; }
      .feature-item { display: table-cell; width: 33%; text-align: center; padding: 10px; }
      .feature-emoji { font-size: 24px; display: block; margin-bottom: 5px; }
      .feature-text { font-size: 12px; font-weight: bold; color: #6b7280; text-transform: uppercase; }
      .footer { background-color: #1f2937; padding: 30px; text-align: center; color: #9ca3af; font-size: 12px; }
      .footer-logo { font-family: 'Georgia', serif; font-size: 18px; color: white; margin-bottom: 5px; }
    </style>
    </head>
    <body>
      <br/><br/>
      <div class="container">
        <div class="hero-image">
          <div class="hero-overlay"></div>
          <div class="hero-text">
            <h1 class="hero-title">Radhe Radhe, ${name}</h1>
            <p class="hero-subtitle">Welcome to the Divine Land</p>
          </div>
        </div>
        
        <div class="accent-bar"></div>

        <div class="content">
          <div class="icon">🪔</div>
          <h2 class="welcome-header">Your Spiritual Journey Begins Here</h2>
          <p class="welcome-text">
            Namaste! We are honored to welcome you to <strong>Braj Darshan</strong>. 
            You have joined a community dedicated to preserving and experiencing the heritage of Lord Krishna's land.
          </p>

          <div class="role-badge">
            Your Role: ${role.toUpperCase()}
          </div>
          
          <br/>

          <a href="http://localhost:3000/login" class="cta-button">
            Start Your Yatra
          </a>

          <div class="features-grid">
            <div class="feature-item">
              <span class="feature-emoji">🗺️</span>
              <span class="feature-text">Plan Trips</span>
            </div>
            <div class="feature-item" style="border-left: 1px solid #fed7aa; border-right: 1px solid #fed7aa;">
              <span class="feature-emoji">🚗</span>
              <span class="feature-text">Book Sewa</span>
            </div>
            <div class="feature-item">
              <span class="feature-emoji">🕉️</span>
              <span class="feature-text">Darshan</span>
            </div>
          </div>
        </div>

        <div class="footer">
          <div class="footer-logo">Braj Darshan</div>
          <p>Connecting Devotees to Divinity</p>
          <p style="margin-top: 15px; border-top: 1px solid #374151; padding-top: 15px;">
            &copy; 2025 Braj Darshan. All rights reserved.<br>
            Vrindavan, Mathura, Uttar Pradesh, India
          </p>
        </div>
      </div>
      <br/><br/>
    </body>
    </html>
    `;

    const mailOptions = {
      from: `"Braj Darshan Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `🌸 Radhe Radhe ${name}! Welcome to Braj Darshan`,
      html: emailContent,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Welcome email sent to ${email}`);
  } catch (error) {
    console.error("❌ Email sending failed:", error);
  }
};

// ============================================================
// 2. BOOKING CONFIRMATION & OTP EMAIL 🚗
// ============================================================
export const sendBookingEmail = async (
  email,
  name,
  otp,
  driverName,
  amount
) => {
  try {
    const emailContent = `
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      body { margin: 0; padding: 0; background-color: #f3f4f6; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
      .container { width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border: 1px solid #e5e7eb; }
      .header { background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%); padding: 30px; text-align: center; color: white; }
      .content { padding: 40px 30px; text-align: center; color: #374151; }
      .otp-box { background-color: #fff7ed; border: 2px dashed #f97316; padding: 20px; margin: 30px 0; border-radius: 12px; text-align: center; }
      .otp-code { font-size: 36px; font-weight: 800; color: #c2410c; letter-spacing: 8px; margin: 10px 0; font-family: monospace; }
      .details-table { width: 100%; border-collapse: collapse; margin-top: 20px; text-align: left; }
      .details-table td { padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #4b5563; }
      .details-table td:last-child { text-align: right; font-weight: bold; color: #111827; }
      .footer { background-color: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #9ca3af; border-top: 1px solid #e5e7eb; }
    </style>
    </head>
    <body>
      <br/><br/>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0; font-size: 24px;">Ride Confirmed! ✅</h1>
          <p style="margin: 5px 0 0; opacity: 0.9;">Your Yatra is Scheduled</p>
        </div>

        <div class="content">
          <p style="font-size: 16px;">Namaste <strong>${name}</strong>,</p>
          <p style="color: #6b7280; margin-bottom: 20px;">Your ride with <strong>${driverName}</strong> has been successfully booked.</p>

          <div class="otp-box">
            <p style="margin: 0; font-size: 11px; font-weight: bold; color: #ea580c; text-transform: uppercase;">Share this OTP with Driver</p>
            <div class="otp-code">${otp}</div>
            <p style="margin: 0; font-size: 12px; color: #9a3412;">Do not share until you board the vehicle.</p>
          </div>

          <table class="details-table">
            <tr>
              <td>Driver Name</td>
              <td>${driverName}</td>
            </tr>
            <tr>
              <td>Amount Paid</td>
              <td style="color: #16a34a;">₹${amount}</td>
            </tr>
            <tr>
              <td>Status</td>
              <td style="color: #ea580c;">Confirmed</td>
            </tr>
          </table>
        </div>

        <div class="footer">
          <p style="margin: 0;">Braj Darshan • Vrindavan</p>
          <p style="margin: 5px 0;">Need Help? Reply to this email.</p>
        </div>
      </div>
      <br/><br/>
    </body>
    </html>
    `;

    await transporter.sendMail({
      from: `"Braj Darshan Rides" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `✅ Ride OTP: ${otp} - Booking Confirmed`,
      html: emailContent,
    });
    console.log(`📧 Booking OTP sent to ${email}`);
  } catch (error) {
    console.error("❌ Booking Email Failed:", error);
  }
};

export default sendWelcomeEmail;
