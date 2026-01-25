import mongoose from "mongoose";
import dotenv from "dotenv";
import Temple from "./models/Temple.js";

dotenv.config();

const temples = [
  // --- MATHURA ---
  {
    name: "Shri Krishna Janmabhoomi",
    lat: 27.5055,
    lng: 77.6705,
    baseTime: 60,
    cost: 0,
    source: "admin",
  },
  {
    name: "Dwarkadhish Temple",
    lat: 27.5049,
    lng: 77.6842,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Vishram Ghat",
    lat: 27.5065,
    lng: 77.6865,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Birla Mandir (Gita Mandir)",
    lat: 27.5218,
    lng: 77.6698,
    baseTime: 40,
    cost: 0,
    source: "admin",
  },
  {
    name: "Bhuteshwar Mahadev",
    lat: 27.4985,
    lng: 77.6625,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Rangeshwar Mahadev",
    lat: 27.4932,
    lng: 77.6789,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Potra Kund",
    lat: 27.506,
    lng: 77.671,
    baseTime: 20,
    cost: 0,
    source: "admin",
  },
  {
    name: "Kans Qila",
    lat: 27.51,
    lng: 77.685,
    baseTime: 45,
    cost: 50, // Entry ticket usually applies for forts
    source: "admin",
  },

  // --- VRINDAVAN ---
  {
    name: "Banke Bihari Temple",
    lat: 27.5806,
    lng: 77.6939,
    baseTime: 60,
    cost: 0,
    source: "admin",
  },
  {
    name: "Prem Mandir",
    lat: 27.5727,
    lng: 77.6729,
    baseTime: 90,
    cost: 0,
    source: "admin",
  },
  {
    name: "ISKCON Vrindavan",
    lat: 27.5746,
    lng: 77.6745,
    baseTime: 60,
    cost: 0,
    source: "admin",
  },
  {
    name: "Radha Raman Temple",
    lat: 27.5828,
    lng: 77.698,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Nidhivan",
    lat: 27.584,
    lng: 77.695,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Radha Vallabh Temple",
    lat: 27.5835,
    lng: 77.696,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Sri Rangji Mandir",
    lat: 27.578,
    lng: 77.691,
    baseTime: 60,
    cost: 0,
    source: "admin",
  },
  {
    name: "Govind Dev Ji Temple",
    lat: 27.582,
    lng: 77.692,
    baseTime: 40,
    cost: 0,
    source: "admin",
  },
  {
    name: "Shahji Temple",
    lat: 27.583,
    lng: 77.697,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Madan Mohan Temple",
    lat: 27.581,
    lng: 77.702,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Priyakant Ju Mandir",
    lat: 27.56,
    lng: 77.658,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Vaishno Devi Dham",
    lat: 27.558,
    lng: 77.66,
    baseTime: 60,
    cost: 0,
    source: "admin",
  },
  {
    name: "Pagal Baba Mandir",
    lat: 27.565,
    lng: 77.67,
    baseTime: 40,
    cost: 0,
    source: "admin",
  },
  {
    name: "Radha Damodar Temple",
    lat: 27.5832,
    lng: 77.699,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Seva Kunj",
    lat: 27.5845,
    lng: 77.6965,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Imli Tala",
    lat: 27.585,
    lng: 77.7,
    baseTime: 20,
    cost: 0,
    source: "admin",
  },
  {
    name: "Katyayani Peeth",
    lat: 27.5785,
    lng: 77.688,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Jaipur Temple",
    lat: 27.575,
    lng: 77.685,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Keshi Ghat",
    lat: 27.586,
    lng: 77.701,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Gopeshwar Mahadev",
    lat: 27.5838,
    lng: 77.6945,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },

  // --- GOVARDHAN ---
  {
    name: "Danghati Temple",
    lat: 27.498,
    lng: 77.465,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Radha Kund",
    lat: 27.525,
    lng: 77.485,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Shyam Kund",
    lat: 27.5255,
    lng: 77.4855,
    baseTime: 20,
    cost: 0,
    source: "admin",
  },
  {
    name: "Kusum Sarovar",
    lat: 27.51,
    lng: 77.48,
    baseTime: 40,
    cost: 0,
    source: "admin",
  },
  {
    name: "Mansi Ganga",
    lat: 27.5,
    lng: 77.46,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Mukharvind",
    lat: 27.48,
    lng: 77.45,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Haridev Mandir",
    lat: 27.501,
    lng: 77.461,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },

  // --- BARSANA ---
  {
    name: "Radha Rani Temple (Ladliji)",
    lat: 27.647,
    lng: 77.375,
    baseTime: 90,
    cost: 0,
    source: "admin",
  },
  {
    name: "Kirti Mandir",
    lat: 27.642,
    lng: 77.378,
    baseTime: 60,
    cost: 0,
    source: "admin",
  },
  {
    name: "Maan Mandir",
    lat: 27.65,
    lng: 77.37,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Dan Bihari Temple",
    lat: 27.645,
    lng: 77.38,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },

  // --- NANDGAON ---
  {
    name: "Nand Bhavan",
    lat: 27.712,
    lng: 77.39,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Pavan Sarovar",
    lat: 27.715,
    lng: 77.392,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },

  // --- GOKUL & OTHERS ---
  {
    name: "Raman Reti",
    lat: 27.43,
    lng: 77.72,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Brahmand Ghat",
    lat: 27.435,
    lng: 77.725,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Chintaharan Mahadev",
    lat: 27.428,
    lng: 77.73,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Dauji Mandir",
    lat: 27.41,
    lng: 77.8,
    baseTime: 45,
    cost: 0,
    source: "admin",
  },
  {
    name: "Raval (Radha's Birthplace)",
    lat: 27.45,
    lng: 77.75,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
  {
    name: "Chamunda Devi",
    lat: 27.502,
    lng: 77.675,
    baseTime: 30,
    cost: 0,
    source: "admin",
  },
];

const importData = async () => {
  try {
    console.log("🔌 Connecting to Database...");
    await mongoose.connect(process.env.MONGO_URI);

    console.log("🧹 Clearing old data...");
    await Temple.deleteMany();

    console.log("📥 Inserting Temples...");
    await Temple.insertMany(temples);

    console.log("✅ Data Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
