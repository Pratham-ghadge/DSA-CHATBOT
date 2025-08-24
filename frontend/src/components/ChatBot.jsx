import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const ChatBot = () => {
  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([
    { type: "bot", text: "Welcome! Ask me any DSA question." },
  ]);
  const chatEndRef = useRef(null);

  const handleAsk = async () => {
    if (!question.trim()) return;

    // Add user question
    setChat((prev) => [...prev, { type: "user", text: question }]);
    setQuestion("");

    try {
      const res = await axios.post("http://localhost:5000/api/chat/ask", { question });
      // Add AI answer
      setChat((prev) => [...prev, { type: "bot", text: res.data.answer }]);
    } catch (error) {
      setChat((prev) => [
        ...prev,
        { type: "bot", text: "Error: " + (error.response?.data?.message || "Something went wrong") },
      ]);
    }
  };

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-tr from-indigo-900 via-blue-900 to-purple-900 p-4">
      {/* Header */}
      <header className="text-center text-white mb-6">
        <h1 className="text-4xl font-bold">AI DSA Chatbot 🤖</h1>
        <p className="text-gray-300 mt-1">Ask any DSA question and get detailed answers</p>
      </header>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col max-w-5xl mx-auto bg-gray-900/70 backdrop-blur-md rounded-xl shadow-xl p-6 overflow-hidden">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 px-2">
          {chat.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-xl shadow-md ${
                  msg.type === "user"
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-br-none"
                    : "bg-gray-800 text-gray-100 rounded-bl-none border-l-4 border-blue-500"
                }`}
              >
                {msg.text.split("\n").map((line, i) => (
                  <p key={i} className="whitespace-pre-wrap mb-1">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* Input Area */}
        <div className="flex gap-2">
          <textarea
            className="flex-1 px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            rows={2}
            placeholder="Type your DSA question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleAsk())}
          />
          <button
            onClick={handleAsk}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transform transition duration-300 rounded-xl font-semibold text-white shadow-lg"
          >
            Ask
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-300 mt-4">
        Designed for learning DSA with AI assistance
      </footer>
    </div>
  );
};

export default ChatBot;
