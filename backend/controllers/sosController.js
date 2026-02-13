import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendSOS = async (req, res) => {
  const { latitude, longitude, userName, contact } = req.body;

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Location data missing" });
  }

  // Create Google Maps Link
  const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

  const messageBody = `🚨 SOS ALERT! 🚨\nUser ${userName} needs help!\nLocation: ${mapLink}\nContact: ${contact}`;

  try {
    await client.messages.create({
      body: messageBody,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.EMERGENCY_CONTACT_NUMBER, // In real app, fetch from user profile
    });

    res.status(200).json({ message: "SOS Sent Successfully!" });
  } catch (error) {
    console.error("Twilio Error:", error);
    res.status(500).json({ message: "Failed to send SOS" });
  }
};

export default sendSOS;
