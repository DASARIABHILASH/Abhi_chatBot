const Header = ({ onClear, msgCount }) => {
  return (
    <div
      className="flex-shrink-0 px-6 py-4 flex justify-between items-center shadow-lg"
      style={{
        background: "linear-gradient(90deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
          style={{
            background: "rgba(255,255,255,0.2)",
            border: "2px solid rgba(255,255,255,0.35)",
          }}
        >
          🤖
        </div>
        <div>
          <h1 className="text-white font-bold text-xl leading-tight tracking-wide">
           AbhiAssist — AI Powered Chat
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse inline-block" />
            <span className="text-blue-100 text-xs font-medium">Online • Gemini AI</span>
          </div>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        <div
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          <span className="text-blue-100 text-xs">Messages:</span>
          <span className="text-white text-xs font-bold">{msgCount}</span>
        </div>

        <button
          onClick={onClear}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all text-white"
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(239,68,68,0.45)";
            e.currentTarget.style.borderColor = "rgba(248,113,113,0.5)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "rgba(255,255,255,0.15)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
          }}
        >
          🗑️ <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>
    </div>
  );
};

export default Header;
