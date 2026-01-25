import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

console.log("🔍 Connecting to Google to check available models...");

fetch(url)
  .then((res) => res.json())
  .then((data) => {
    if (data.error) {
      console.error("\n❌ API Error:", data.error.message);
    } else if (data.models) {
      console.log("\n✅ SUCCESS! Here are the models your API Key can use:");
      console.log("------------------------------------------------");
      data.models.forEach((m) => {
        // We only care about models that support 'generateContent'
        if (m.supportedGenerationMethods.includes("generateContent")) {
          console.log(`Model Name: ${m.name.replace("models/", "")}`);
        }
      });
      console.log("------------------------------------------------");
      console.log("👉 Use one of the names above in your aiController.js");
    } else {
      console.log("⚠️ No models found. Check your API key permissions.");
    }
  })
  .catch((err) => console.error("Network Error:", err));
