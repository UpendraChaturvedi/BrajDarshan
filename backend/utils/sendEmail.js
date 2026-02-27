
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import PDFDocument from "pdfkit";

dotenv.config();

const FRONTEND_LINK = "https://braj-darshan.vercel.app";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ============================================================
// 1. WELCOME EMAIL (Standard)
// ============================================================
export const sendWelcomeEmail = async (email, name, role) => {
  try {
    const emailContent = `
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      body { margin: 0; padding: 0; background-color: #fff7ed; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
      .container { width: 100%; max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(234, 88, 12, 0.15); border: 1px solid #fed7aa; }
      .hero-image { width: 100%; height: 250px; background-image: url('https://images.unsplash.com/photo-1598090216740-eb040d8c3f82?q=80&w=664&auto=format&fit=crop'); background-size: cover; background-position: center; position: relative; }
      .hero-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6)); }
      .content { padding: 40px; text-align: center; color: #4b5563; }
      .welcome-header { font-family: 'Georgia', serif; font-size: 28px; color: #ea580c; margin-bottom: 10px; }
      .role-badge { display: inline-block; background-color: #fff7ed; border: 1px solid #fdba74; padding: 8px 20px; border-radius: 20px; color: #c2410c; font-weight: bold; font-size: 12px; margin-bottom: 25px; letter-spacing: 1px; }
      .cta-button { background-color: #ea580c; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; box-shadow: 0 4px 10px rgba(234, 88, 12, 0.3); }
      .footer { background-color: #292524; padding: 30px; text-align: center; color: #a8a29e; font-size: 12px; }
    </style>
    </head>
    <body>
      <div class="container">
        <div class="hero-image"><div class="hero-overlay"></div></div>
        <div class="content">
          <h2 class="welcome-header">Radhe Radhe, ${name}!</h2>
          <p>Welcome to <strong>Braj Darshan</strong>. Your spiritual journey begins now.</p>
          <div class="role-badge">ROLE: ${role.toUpperCase()}</div>
          <br/>
          <a href="${FRONTEND_LINK}/login" class="cta-button">Start Yatra</a>
        </div>
        <div class="footer">
          &copy; 2025 Braj Darshan. Vrindavan, India.
        </div>
      </div>
    </body>
    </html>
    `;

    await transporter.sendMail({
      from: `"Braj Darshan Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `🌸 Welcome to Braj Darshan, ${name}!`,
      html: emailContent,
    });
    console.log(`📧 Welcome email sent to ${email}`);
  } catch (error) {
    console.error("❌ Email sending failed:", error);
  }
};

// ============================================================
// 2. 🎫 BOOKING RECEIPT (FIXED & BEAUTIFUL)
// ============================================================
export const sendBookingConfirmation = async (email, name, bookingDetails) => {
  try {
    const doc = new PDFDocument({ size: "A4", margin: 0 });
    let buffers = [];
    doc.on("data", buffers.push.bind(buffers));

    // --- COLORS & FONTS ---
    const orange = "#ea580c";
    const dark = "#111827";
    const gray = "#6b7280";
    const lightGray = "#f3f4f6";

    // ================= HEADER =================
    doc.rect(0, 0, 595, 160).fill(orange);

    // VECTOR GRAPHIC: Decorative Circle (Replaces broken emoji)
    // Centers drawing at X=297.5 (Middle of A4)
    doc.save(); // Save context
    doc.translate(297.5, 60);
    doc.circle(0, 0, 25).lineWidth(2).strokeColor("#fbbf24").stroke(); // Outer ring
    doc.circle(0, 0, 18).lineWidth(1).strokeColor("#ffffff").stroke(); // Inner ring
    doc.restore(); // Restore context

    // Title & Subtitle (Perfectly Centered)
    doc
      .fillColor("#ffffff")
      .font("Helvetica-Bold")
      .fontSize(26)
      .text("BRAJ DARSHAN", 0, 95, { align: "center", width: 595 });

    doc
      .font("Helvetica")
      .fontSize(10)
      .opacity(0.9)
      .text("OFFICIAL YATRA RECEIPT", 0, 130, {
        align: "center",
        width: 595,
        letterSpacing: 2,
      });

    // ================= GREETING =================
    doc.moveDown(4); // Move cursor down

    doc
      .fillColor(dark)
      .opacity(1)
      .font("Helvetica-Bold")
      .fontSize(18)
      .text(`Radhe Radhe, ${name}`, 0, doc.y, { align: "center", width: 595 });

    doc.moveDown(0.5);
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(gray)
      .text(
        "Your booking has been confirmed. Have a safe and divine journey.",
        0,
        doc.y,
        { align: "center", width: 595 }
      );

    // ================= RECEIPT CARD =================
    doc.moveDown(2);
    const cardX = 75; // Left margin of card
    const cardWidth = 445; // Width of card
    let yPos = doc.y;

    // Card Header (Booking ID)
    doc.roundedRect(cardX, yPos, cardWidth, 40, 5).fill(dark);
    doc
      .fillColor("#ffffff")
      .font("Helvetica-Bold")
      .fontSize(11)
      .text("BOOKING ID", cardX + 20, yPos + 14);
    doc.text(
      `#${bookingDetails.bookingId.toString().slice(-6).toUpperCase()}`,
      cardX,
      yPos + 14,
      { align: "right", width: cardWidth - 20 }
    );

    // Card Body Background
    yPos += 40;
    doc.rect(cardX, yPos, cardWidth, 240).fill("#ffffff");
    doc
      .rect(cardX, yPos, cardWidth, 240)
      .strokeColor(lightGray)
      .lineWidth(1)
      .stroke();

    // --- ROW GENERATOR FUNCTION ---
    const drawRow = (label, value, y) => {
      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(gray)
        .text(label, cardX + 20, y);
      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(dark)
        .text(value, cardX, y, { align: "right", width: cardWidth - 20 });

      // Dotted Line Separator
      doc
        .moveTo(cardX + 20, y + 20)
        .lineTo(cardX + cardWidth - 20, y + 20)
        .dash(3, { space: 3 })
        .strokeColor(lightGray)
        .stroke()
        .undash(); // Reset dash
    };

    let contentY = yPos + 25;
    drawRow("Pickup Location", bookingDetails.source, contentY);
    contentY += 40;
    drawRow("Drop Location", bookingDetails.destination, contentY);
    contentY += 40;
    drawRow("Date of Journey", bookingDetails.date.split("T")[0], contentY);
    contentY += 40;
    drawRow("Driver Name", bookingDetails.driverName, contentY);
    contentY += 40;
    drawRow("Vehicle Number", bookingDetails.vehicleNo || "N/A", contentY);

    // ================= TOTAL PRICE (Highlighted) =================
    yPos += 240; // Move below card body
    doc.roundedRect(cardX, yPos, cardWidth, 60, 5).fill("#fff7ed"); // Light Orange bg
    doc.rect(cardX, yPos, cardWidth, 60).strokeColor("#fed7aa").stroke();

    doc
      .fillColor(orange)
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("TOTAL AMOUNT PAID", cardX + 20, yPos + 24);

    doc.fontSize(22).text(`₹ ${bookingDetails.price}`, cardX, yPos + 18, {
      align: "right",
      width: cardWidth - 20,
    });

    // ================= FOOTER =================
    const footerY = 780;
    doc.rect(0, footerY, 595, 62).fill(dark);
    doc
      .fillColor("#9ca3af")
      .fontSize(9)
      .font("Helvetica")
      .text("Braj Darshan | Vrindavan, India", 0, footerY + 25, {
        align: "center",
        width: 595,
      });

    doc.end();

    const pdfBuffer = await new Promise((resolve) => {
      doc.on("end", () => resolve(Buffer.concat(buffers)));
    });

    // --- SEND EMAIL (UPDATED WITH OTP) ---
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; text-align: center;">
        <h2 style="color: #ea580c;">Yatra Confirmed! ✅</h2>
        <p>Namaste <strong>${name}</strong>,</p>
        <p>Your ride with <strong>${bookingDetails.driverName}</strong> is confirmed.</p>
        
        <div style="background: #fff7ed; padding: 20px; border-radius: 12px; margin: 20px auto; max-width: 300px; border: 2px dashed #ea580c;">
            <p style="margin: 0; color: #ea580c; font-weight: bold; text-transform: uppercase; font-size: 12px;">Your Ride PIN (OTP)</p>
            <h1 style="margin: 10px 0 0 0; font-size: 36px; color: #111827; letter-spacing: 5px;">${bookingDetails.otp}</h1>
            <p style="margin: 10px 0 0 0; font-size: 12px; color: #6b7280;">Give this code to the driver to start the ride.</p>
        </div>

        <br/>
        <p>👇 <strong>Download your Official Receipt below</strong> 👇</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Braj Darshan Accounts" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `✅ Booking Confirmed (OTP: ${bookingDetails.otp})`,
      html: htmlContent,
      attachments: [
        {
          filename: `Receipt_${bookingDetails.bookingId
            .toString()
            .slice(-6)}.pdf`,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    console.log(`📧 Receipt + OTP sent to ${email}`);
  } catch (error) {
    console.error("❌ Email Error:", error);
  }
};

export default sendWelcomeEmail;