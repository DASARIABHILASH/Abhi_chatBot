import { useState, useRef, useEffect } from "react";
import Header from "./components/Header";
import ChatMessage from "./components/ChatMessage";
import TypingIndicator from "./components/TypingIndicator";
import InputBar from "./components/InputBar";

const WELCOME = {
  id: 0,
  role: "ai",
  text: "👋 Hello! I'm your **AI Assistant** powered by Gemini.\n\nHere's what I can do:\n- 💬 **Chat** — ask me anything\n- 🎤 **Voice** — click the mic and speak\n- 📷 **Images** — upload an image and I'll describe it\n\nHow can I help you today?",
  timestamp: new Date(),
};

const QUICK_PROMPTS = [
  "What is JavaScript?",
  "Explain React hooks",
  "Write a Python function",
  "What is machine learning?",
];

const App = () => {
  const [messages, setMessages] = useState([WELCOME]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async ({ text, image, imageType, imagePreview }) => {
    if (!text && !image) return;

    const userMsg = {
      id: Date.now(),
      role: "user",
      text: text || "📷 Sent an image",
      image: imagePreview || null,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, image, imageType }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "ai",
          text: data.reply || "Sorry, I could not get a response.",
          timestamp: new Date(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "ai",
          text: "❌ **Connection error.** Make sure the backend is running:\n```\ncd backend\nnode server.js\n```",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      ...WELCOME,
      id: Date.now(),
      text: "🧹 Chat cleared! Ready for a fresh conversation. What would you like to talk about?",
      timestamp: new Date(),
    }]);
  };

  const userMsgCount = messages.filter((m) => m.role === "user").length;

  return (
    <div
      className="h-screen w-screen flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #e0f0ff 0%, #cce4ff 25%, #b8d9ff 50%, #d4eaff 75%, #e8f4ff 100%)",
      }}
    >
      {/* Background blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, #60a5fa, transparent)" }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #93c5fd, transparent)" }} />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, #2563eb, transparent)" }} />
      </div>

      {/* Main shell */}
      <div className="relative flex flex-col h-full max-w-4xl w-full mx-auto">
        <Header onClear={clearChat} msgCount={userMsgCount} />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Quick prompts — only on first load */}
        {messages.length === 1 && !loading && (
          <div className="px-4 pb-3 flex flex-wrap gap-2 justify-center">
            {QUICK_PROMPTS.map((hint) => (
              <button
                key={hint}
                onClick={() => sendMessage({ text: hint })}
                className="text-sm px-4 py-2 rounded-xl font-medium shadow-sm transition-all"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  border: "1.5px solid rgba(59,130,246,0.4)",
                  color: "#1d4ed8",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#dbeafe";
                  e.currentTarget.style.borderColor = "#3b82f6";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.75)";
                  e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)";
                }}
              >
                {hint}
              </button>
            ))}
          </div>
        )}

        <InputBar onSend={sendMessage} loading={loading} />
      </div>
    </div>
  );
};

export default App;
