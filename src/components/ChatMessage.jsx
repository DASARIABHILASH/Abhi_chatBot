import ReactMarkdown from "react-markdown";
import { useState } from "react";

const ChatMessage = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const copy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`msg-in flex items-end gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-2xl flex items-center justify-center text-base shadow-md"
        style={{
          background: isUser
            ? "linear-gradient(135deg, #1d4ed8, #3b82f6)"
            : "linear-gradient(135deg, #2563eb, #60a5fa)",
          border: "2px solid rgba(255,255,255,0.7)",
        }}
      >
        {isUser ? "👤" : "🤖"}
      </div>

      {/* Bubble area */}
      <div className={`max-w-[78%] group flex flex-col ${isUser ? "items-end" : "items-start"}`}>

        {/* Image preview */}
        {message.image && (
          <div className="mb-2">
            <img
              src={message.image}
              alt="uploaded"
              className="max-w-[220px] max-h-[180px] rounded-2xl object-cover shadow-md"
              style={{ border: "2px solid rgba(59,130,246,0.45)" }}
            />
          </div>
        )}

        {/* Text bubble */}
        {message.text && (
          <div className="relative">
            <div
              className="px-4 py-3 rounded-2xl shadow-md text-sm leading-relaxed"
              style={
                isUser
                  ? {
                      background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
                      color: "white",
                      borderBottomRightRadius: "4px",
                      boxShadow: "0 4px 14px rgba(37,99,235,0.3)",
                    }
                  : {
                      background: "rgba(255,255,255,0.93)",
                      color: "#1e293b",
                      border: "1.5px solid rgba(147,197,253,0.6)",
                      borderBottomLeftRadius: "4px",
                      boxShadow: "0 2px 12px rgba(59,130,246,0.12)",
                    }
              }
            >
              {isUser ? (
                <p className="whitespace-pre-wrap">{message.text}</p>
              ) : (
                <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-p:my-1 prose-headings:text-blue-800 prose-strong:text-blue-900 prose-code:bg-blue-50 prose-code:text-blue-700 prose-code:px-1.5 prose-code:rounded prose-pre:bg-slate-900 prose-pre:text-blue-100 prose-pre:border prose-pre:border-blue-900/30">
                  <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>
              )}
            </div>

            {/* Copy button for AI replies */}
            {!isUser && (
              <button
                onClick={copy}
                className="mt-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center gap-1.5 text-xs px-3 py-1 rounded-lg"
                style={{
                  background: "rgba(59,130,246,0.1)",
                  border: "1px solid rgba(59,130,246,0.25)",
                  color: "#2563eb",
                }}
              >
                {copied ? "✅ Copied!" : "📋 Copy"}
              </button>
            )}
          </div>
        )}

        {/* Timestamp */}
        <span className="text-xs mt-1 px-1" style={{ color: "#94a3b8" }}>
          {time}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
