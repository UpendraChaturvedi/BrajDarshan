import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import { Bot, Send, Sparkles, MessageSquare, User, Info } from "lucide-react";

const Guide = () => {
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Initial Chat History
  const [chatHistory, setChatHistory] = useState([
    {
      type: "ai",
      text: "Radhe Radhe! 🙏 I am your personal Braj Sahayak (Assistant). \n\nI can help you with:\n1. Temple Timings ⏰\n2. Famous Food Spots 🥛\n3. History of Braj 📜\n\nWhat would you like to know?",
    },
  ]);

  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  // --- AI LOGIC (The Brain) ---
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    // 1. Add User Message
    const userMessage = chatInput;
    setChatHistory((prev) => [...prev, { type: "user", text: userMessage }]);
    setChatInput("");
    setIsTyping(true); // Show typing indicator

    // 2. Simulate AI Thinking Delay
    setTimeout(() => {
      let reply =
        "I am still learning about that. Try asking about 'Banke Bihari' or 'Lassi'.";
      const q = userMessage.toLowerCase();

      // --- KNOWLEDGE BASE ---
      if (q.includes("hi") || q.includes("hello") || q.includes("radhe")) {
        reply =
          "Radhe Radhe! Welcome to the holy land. How can I guide you today?";
      } else if (q.includes("banke bihari")) {
        reply =
          "The Banke Bihari Temple is the most famous temple in Vrindavan. \n\n🕒 Timings:\nSummer: 7:45 AM - 12:00 PM & 5:30 PM - 9:30 PM\nWinter: 8:45 AM - 1:00 PM & 4:30 PM - 8:30 PM.";
      } else if (q.includes("prem mandir")) {
        reply =
          "Prem Mandir (Temple of Love) looks spectacular at night with its lighting! \n\n🕒 Timings: 5:30 AM – 12:00 PM and 4:30 PM – 8:30 PM. The musical fountain show starts at 7:00 PM.";
      } else if (q.includes("iskcon")) {
        reply =
          "ISKCON Vrindavan (Krishna Balaram Mandir) is known for its cleanliness and 24-hour Kirtan. \n\n🕒 Samadhi Darshan opens at 4:10 AM. Mangala Aarti is at 4:30 AM.";
      } else if (
        q.includes("food") ||
        q.includes("eat") ||
        q.includes("restaurant")
      ) {
        reply =
          "Braj is famous for:\n1. 🥛 Lassi & Rabri (Near Banke Bihari)\n2. 🍬 Peda (Mathura is best for this)\n3. 🍛 Chotiwala Restaurant (For proper Thali)\n4. 🥘 Nidhivan Area (Street Food)";
      } else if (q.includes("yamuna") || q.includes("river")) {
        reply =
          "The Yamuna river is sacred. You can take a boat ride at Keshi Ghat. Please do not pollute the river while visiting.";
      } else if (q.includes("shopping") || q.includes("buy")) {
        reply =
          "Loi Bazaar is great for buying clothes, idols, and handicrafts. Be careful of monkeys while carrying bags!";
      } else if (q.includes("monkey")) {
        reply =
          "⚠️ Warning: The monkeys in Vrindavan are notoriously naughty! Keep your spectacles, phone, and food hidden while walking in narrow lanes.";
      }

      setChatHistory((prev) => [...prev, { type: "ai", text: reply }]);
      setIsTyping(false); // Hide typing indicator
    }, 1500); // 1.5s delay makes it feel real
  };

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto min-h-screen bg-gray-50">
        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-orange-100 rounded-full mb-4">
            <Sparkles className="text-orange-600" size={24} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Braj AI Assistant
          </h1>
          <p className="text-gray-500 mt-2">
            Your 24/7 Spiritual & Travel Guide
          </p>
        </div>

        {/* CHAT CONTAINER */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-200 overflow-hidden flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-4 flex items-center gap-3 text-white shadow-md">
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
              <Bot size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Radha (AI Guide)</h3>
              <div className="flex items-center gap-1.5 opacity-90">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-xs font-medium">
                  Online & Ready to Help
                </span>
              </div>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
            {/* Timestamp */}
            <div className="text-center">
              <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider">
                Today
              </span>
            </div>

            {chatHistory.map((msg, i) => (
              <div
                key={i}
                className={`flex w-full ${
                  msg.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${
                    msg.type === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold shadow-sm ${
                      msg.type === "user"
                        ? "bg-gray-900 text-white"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {msg.type === "user" ? (
                      <User size={14} />
                    ) : (
                      <Bot size={16} />
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-line ${
                      msg.type === "user"
                        ? "bg-gray-900 text-white rounded-tr-none"
                        : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start w-full">
                <div className="flex gap-3 max-w-[70%]">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                    <Bot size={16} />
                  </div>
                  <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1 items-center h-12">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></span>
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500 transition-all shadow-inner">
              <input
                type="text"
                className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none text-gray-700 placeholder-gray-400"
                placeholder="Ask about temples, food, or timings..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                disabled={!chatInput.trim()}
                className={`p-3 rounded-xl transition-all shadow-md flex items-center justify-center ${
                  chatInput.trim()
                    ? "bg-orange-600 text-white hover:bg-orange-700 hover:scale-105"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <Send size={20} />
              </button>
            </div>
            <div className="text-center mt-2">
              <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
                <Info size={10} /> AI can make mistakes. Please verify critical
                timings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Guide;
