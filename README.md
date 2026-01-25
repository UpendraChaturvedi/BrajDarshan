# 🌸 Braj Darshan

**Connecting Devotees to Divinity.**
A comprehensive full-stack platform designed to help pilgrims navigate, plan, and experience the spiritual heritage of Braj (Mathura, Vrindavan) with ease.

## 🚀 Live Demo
- **Frontend (Live Site):** [https://braj-darshan.vercel.app](https://braj-darshan.vercel.app)
- **Backend API:** [https://braj-darshan-1zbp.onrender.com](https://braj-darshan-1zbp.onrender.com)

---

## ✨ Key Features

### 🌍 Smart Travel Planner
- **Interactive Maps:** Visual route planning using Leaflet maps.
- **Custom Routes:** Generate optimized paths for temples and spiritual spots.
- **Govt. Bus Schedules:** View routes and prices for local government transport.

### 🤖 AI Spiritual Guide
- **Powered by Gemini AI:** An intelligent chatbot that answers questions about temple timings, history, and rituals in real-time.

### 🚗 Service Booking System
- **Find Drivers & Guides:** Browse verified service providers with transparent pricing.
- **Direct Booking:** Users can easily book services and view contact details for coordination.
- **Role-Based Dashboards:** Separate panels for Visitors, Service Providers, and Admins.

### 🛡️ Admin Control Panel
- **Verification System:** Admins approve or reject drivers and guides before they go live.
- **Complaint Management:** Track and resolve user complaints to ensure safety.
- **Content Management:** Add or remove government bus routes and update prices.

---

## 🛠️ Tech Stack Used

### **Frontend (Client-Side)**
- **React.js:** Building the dynamic user interface.
- **Tailwind CSS:** For modern, responsive, and beautiful styling.
- **Leaflet & React-Leaflet:** For interactive maps and routing.
- **Lucide React:** For clean and professional icons.
- **Axios:** For API communication.
- **Vite:** For fast build and development.

### **Backend (Server-Side)**
- **Node.js & Express.js:** Robust REST API architecture.
- **MongoDB & Mongoose:** NoSQL database for managing users, bookings, and routes.
- **JWT (JSON Web Tokens):** Secure authentication and session management.
- **Bcrypt.js:** Password encryption for security.
- **Nodemailer:** Sends beautiful welcome emails upon registration.
- **Google Generative AI:** Integration with Gemini API for the chatbot.

---

## ⚙️ Environment Variables

To run this project locally, you will need to add the following environment variables to your `.env` file in the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_digit_app_password
GEMINI_API_KEY=your_google_gemini_api_key
ADMIN_SECRET=your_admin_secret_code
