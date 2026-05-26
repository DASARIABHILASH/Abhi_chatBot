import { useState, useRef } from "react";

const InputBar = ({ onSend, loading }) => {
  const [text, setText] = useState("");
  const [recording, setRecording] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [imageType, setImageType] = useState(null);
  const fileRef = useRef(null);
  const recognitionRef = useRef(null);

  // ── Send ──────────────────────────────────────────────
  const handleSend = () => {
    if ((!text.trim() && !imageData) || loading) return;
    onSend({ text: text.trim(), image: imageData, imageType, imagePreview });
    setText("");
    setImagePreview(null);
    setImageData(null);
    setImageType(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ── Image ─────────────────────────────────────────────
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target.result;
      setImagePreview(result);
      setImageData(result.split(",")[1]);
      setImageType(file.type);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageData(null);
    setImageType(null);
  };

  // ── Voice ─────────────────────────────────────────────
  const toggleRecording = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Voice not supported. Please use Google Chrome.");
      return;
    }
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setText((prev) => (prev ? prev + " " + transcript : transcript));
    };
    recognition.onend = () => setRecording(false);
    recognition.onerror = () => setRecording(false);
    recognitionRef.current = recognition;
    recognition.start();
    setRecording(true);
  };

  const canSend = (text.trim() || imageData) && !loading;

  return (
    <div
      className="flex-shrink-0 px-4 pt-3 pb-5"
      style={{
        background: "linear-gradient(180deg, rgba(219,234,254,0.85) 0%, rgba(191,219,254,0.97) 100%)",
        borderTop: "1.5px solid rgba(147,197,253,0.55)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Image preview strip */}
      {imagePreview && (
        <div
          className="mb-3 flex items-center gap-3 p-2.5 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.85)",
            border: "1.5px solid rgba(59,130,246,0.35)",
            boxShadow: "0 2px 10px rgba(59,130,246,0.1)",
          }}
        >
          <div className="relative flex-shrink-0">
            <img
              src={imagePreview}
              alt="preview"
              className="h-14 w-14 object-cover rounded-xl"
              style={{ border: "2px solid rgba(59,130,246,0.4)" }}
            />
            <button
              onClick={removeImage}
              className="absolute -top-1.5 -right-1.5 bg-red-500 hover:bg-red-400 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold shadow"
            >
              ×
            </button>
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ color: "#1d4ed8" }}>Image attached</p>
            <p className="text-xs" style={{ color: "#64748b" }}>Will be sent with your message</p>
          </div>
        </div>
      )}

      {/* Input row */}
      <div className="flex items-end gap-2.5">

        {/* Image upload button */}
        <button
          onClick={() => fileRef.current.click()}
          disabled={loading}
          title="Upload Image"
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl transition-all disabled:opacity-40"
          style={{
            background: "white",
            border: "1.5px solid rgba(59,130,246,0.45)",
            color: "#2563eb",
            boxShadow: "0 2px 8px rgba(59,130,246,0.15)",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#dbeafe"}
          onMouseLeave={e => e.currentTarget.style.background = "white"}
        >
          📷
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />

        {/* TEXTAREA — white background, black text */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          rows={2}
          placeholder={
            recording
              ? "🎤 Listening... speak now"
              : "Type a message, record voice, or upload an image..."
          }
          className="flex-1 px-4 py-3 rounded-2xl text-sm outline-none leading-relaxed disabled:opacity-50 transition-all"
          style={{
            background: recording ? "#fff5f5" : "white",
            border: recording
              ? "1.5px solid #f87171"
              : "1.5px solid rgba(59,130,246,0.45)",
            color: "#111827",
            caretColor: "#2563eb",
            resize: "none",
            boxShadow: "0 2px 10px rgba(59,130,246,0.12)",
          }}
          onFocus={e => {
            if (!recording) {
              e.target.style.borderColor = "#2563eb";
              e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.18), 0 2px 10px rgba(59,130,246,0.12)";
            }
          }}
          onBlur={e => {
            if (!recording) {
              e.target.style.borderColor = "rgba(59,130,246,0.45)";
              e.target.style.boxShadow = "0 2px 10px rgba(59,130,246,0.12)";
            }
          }}
        />

        {/* Mic button */}
        <button
          onClick={toggleRecording}
          disabled={loading}
          title={recording ? "Stop recording" : "Record voice"}
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl transition-all disabled:opacity-40"
          style={
            recording
              ? {
                  background: "#ef4444",
                  border: "1.5px solid #dc2626",
                  color: "white",
                  boxShadow: "0 0 16px rgba(239,68,68,0.45)",
                }
              : {
                  background: "white",
                  border: "1.5px solid rgba(59,130,246,0.45)",
                  color: "#2563eb",
                  boxShadow: "0 2px 8px rgba(59,130,246,0.15)",
                }
          }
          onMouseEnter={e => { if (!recording) e.currentTarget.style.background = "#fee2e2"; }}
          onMouseLeave={e => { if (!recording) e.currentTarget.style.background = "white"; }}
        >
          🎤
        </button>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!canSend}
          title="Send"
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-lg font-bold transition-all"
          style={
            canSend
              ? {
                  background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
                  border: "1.5px solid #2563eb",
                  color: "white",
                  boxShadow: "0 4px 16px rgba(37,99,235,0.45)",
                }
              : {
                  background: "rgba(255,255,255,0.6)",
                  border: "1.5px solid rgba(147,197,253,0.4)",
                  color: "#93c5fd",
                  cursor: "not-allowed",
                }
          }
        >
          {loading ? (
            <div
              className="w-4 h-4 rounded-full border-2 animate-spin"
              style={{ borderColor: "rgba(255,255,255,0.35)", borderTopColor: "white" }}
            />
          ) : "➤"}
        </button>
      </div>

      {/* Hint bar */}
      <div className="flex items-center justify-center gap-4 mt-2.5">
        <span className="text-xs" style={{ color: "#64748b" }}>⌨️ Enter to send</span>
        <span style={{ color: "#cbd5e1" }}>•</span>
        <span className="text-xs" style={{ color: "#64748b" }}>⇧ Shift+Enter for new line</span>
        <span style={{ color: "#cbd5e1" }}>•</span>
        <span className="text-xs" style={{ color: "#64748b" }}>📷 Images supported</span>
      </div>
    </div>
  );
};

export default InputBar;
