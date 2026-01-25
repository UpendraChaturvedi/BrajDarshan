import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// 👇 LIVE LINK
const FRONTEND_LINK = "https://braj-darshan.vercel.app";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ============================================================
// 1. WELCOME EMAIL (Divine Theme) 🌸
// ============================================================
const sendWelcomeEmail = async (email, name, role) => {
  try {
    const emailContent = `
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      body { margin: 0; padding: 0; background-color: #fff7ed; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
      .container { width: 100%; max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(234, 88, 12, 0.15); border: 1px solid #fed7aa; }
      
      /* HERO SECTION */
      .hero-image { 
        width: 100%; 
        height: 320px; 
        background-image: url('https://images.unsplash.com/photo-1598090216740-eb040d8c3f82?q=80&w=664&auto=format&fit=crop'); 
        background-size: cover; 
        background-position: center; 
        position: relative; 
      }
      .hero-overlay { 
        position: absolute; 
        top: 0; left: 0; width: 100%; height: 100%; 
        background: linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.7)); 
      }
      .hero-text { 
        position: absolute; 
        bottom: 40px; 
        width: 100%; 
        text-align: center; 
        color: white; 
        text-shadow: 0 2px 10px rgba(0,0,0,0.5);
      }
      .hero-title { 
        font-family: 'Georgia', serif; 
        font-size: 38px; 
        margin: 0; 
        letter-spacing: 1px;
      }
      .hero-subtitle { 
        font-size: 14px; 
        letter-spacing: 3px; 
        text-transform: uppercase; 
        color: #fed7aa; 
        margin-top: 8px; 
        font-weight: 600; 
      }

      /* ACCENT BAR */
      .accent-bar { height: 6px; background: linear-gradient(90deg, #f59e0b, #ea580c, #dc2626); width: 100%; }

      /* CONTENT */
      .content { padding: 50px 40px; text-align: center; color: #4b5563; }
      .icon-circle {
        width: 70px; height: 70px; margin: 0 auto 25px;
        background-color: #fff7ed; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        border: 2px solid #fdba74; font-size: 32px; line-height: 70px;
      }
      .welcome-header { font-family: 'Georgia', serif; font-size: 28px; color: #9a3412; margin: 0 0 15px; }
      .welcome-text { font-size: 16px; line-height: 1.8; color: #57534e; margin-bottom: 30px; }
      
      /* ROLE BADGE */
      .role-badge { 
        display: inline-block; 
        background: linear-gradient(to right, #fff7ed, #ffedd5); 
        border: 1px solid #fdba74; 
        padding: 12px 30px; 
        border-radius: 50px; 
        color: #c2410c; 
        font-weight: bold; 
        font-size: 14px; 
        margin-bottom: 35px;
        letter-spacing: 1px;
      }

      /* CTA BUTTON */
      .cta-button { 
        background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%); 
        color: white; 
        padding: 18px 45px; 
        text-decoration: none; 
        border-radius: 50px; 
        font-weight: bold; 
        font-size: 16px; 
        display: inline-block; 
        box-shadow: 0 10px 20px rgba(234, 88, 12, 0.3); 
        transition: all 0.3s ease; 
      }
      
      /* FEATURES */
      .features-grid { 
        display: table; width: 100%; margin-top: 50px; 
        background-color: #fafaf9; border-radius: 12px; padding: 20px 0;
      }
      .feature-item { display: table-cell; width: 33%; text-align: center; vertical-align: middle; }
      .feature-emoji { font-size: 24px; display: block; margin-bottom: 8px; }
      .feature-text { font-size: 11px; font-weight: 800; color: #78716c; text-transform: uppercase; letter-spacing: 1px; }

      /* FOOTER */
      .footer { background-color: #292524; padding: 40px 20px; text-align: center; color: #a8a29e; font-size: 12px; }
      .footer-logo { font-family: 'Georgia', serif; font-size: 20px; color: #fbbf24; margin-bottom: 10px; }
      .social-links { margin-top: 15px; }
      .social-links span { margin: 0 10px; font-size: 16px; opacity: 0.7; }
    </style>
    </head>
    <body>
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
          <div class="icon-circle">🪔</div>
          
          <h2 class="welcome-header">Your Spiritual Journey Begins</h2>
          
          <p class="welcome-text">
            Namaste! We are deeply honored to welcome you to <strong>Braj Darshan</strong>. 
            You have joined a sacred community dedicated to preserving the heritage 
            and experiencing the bliss of Lord Krishna's eternal abode.
          </p>

          <div class="role-badge">
            YOU ARE JOINING AS: ${role.toUpperCase()}
          </div>
          
          <br/>

          <a href="${FRONTEND_LINK}/login" class="cta-button">
            Begin Your Yatra →
          </a>

          <div class="features-grid">
            <div class="feature-item">
              <span class="feature-emoji">🗺️</span>
              <span class="feature-text">Plan Trips</span>
            </div>
            <div class="feature-item" style="border-left: 1px solid #e7e5e4; border-right: 1px solid #e7e5e4;">
              <span class="feature-emoji">🚌</span>
              <span class="feature-text">Book Sewa</span>
            </div>
            <div class="feature-item">
              <span class="feature-emoji">🕉️</span>
              <span class="feature-text">Live Darshan</span>
            </div>
          </div>
        </div>

        <div class="footer">
          <div class="footer-logo">Braj Darshan</div>
          <p>Connecting Devotees to Divinity</p>
          <div style="margin-top: 20px; border-top: 1px solid #44403c; padding-top: 20px; color: #78716c;">
            &copy; 2025 Braj Darshan. All rights reserved.<br>
            Vrindavan, Mathura, Uttar Pradesh, India
          </div>
        </div>
      </div>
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

export default sendWelcomeEmail;
