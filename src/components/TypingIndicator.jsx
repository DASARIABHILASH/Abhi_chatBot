const TypingIndicator = () => {
  return (
    <div className="msg-in flex items-end gap-3">
      <div
        className="flex-shrink-0 w-9 h-9 rounded-2xl flex items-center justify-center text-base shadow-md"
        style={{
          background: "linear-gradient(135deg, #2563eb, #60a5fa)",
          border: "2px solid rgba(255,255,255,0.7)",
        }}
      >
        🤖
      </div>
      <div
        className="px-5 py-4 rounded-2xl shadow-md"
        style={{
          background: "rgba(255,255,255,0.93)",
          border: "1.5px solid rgba(147,197,253,0.6)",
          borderBottomLeftRadius: "4px",
          boxShadow: "0 2px 12px rgba(59,130,246,0.12)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full dot1" style={{ background: "#3b82f6" }} />
          <div className="w-2.5 h-2.5 rounded-full dot2" style={{ background: "#2563eb" }} />
          <div className="w-2.5 h-2.5 rounded-full dot3" style={{ background: "#1d4ed8" }} />
          <span className="text-xs ml-1" style={{ color: "#64748b" }}>AI is thinking...</span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
