import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChatBubbleLeftRight, HiXMark, HiPaperAirplane } from "react-icons/hi2";
import { chatbotResponses } from "../data";

function getResponse(input) {
  const q = input.toLowerCase();
  if (/\b(hi|hello|hey|greet|howdy)\b/.test(q))
    return chatbotResponses.greet[Math.floor(Math.random() * 2)];
  if (/project|build|app|platform|game|dyslexia|disaster|tour/.test(q))
    return chatbotResponses.projects;
  if (/skill|tech|stack|language|framework|tool|react|python|node/.test(q))
    return chatbotResponses.skills;
  if (/contact|email|phone|reach|connect|hire/.test(q))
    return chatbotResponses.contact;
  if (/achiev|award|win|ieee|competition|certificate/.test(q))
    return chatbotResponses.achievements;
  if (/research|paper|publication|ictis|bangkok|academic/.test(q))
    return chatbotResponses.research;
  return chatbotResponses.default;
}

const SUGGESTIONS = [
  "Tell me about projects",
  "What are her skills?",
  "How to contact?",
  "Achievements?",
];

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/* Typing indicator */
function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 glass-subtle rounded-2xl rounded-bl-sm w-fit">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot w-1.5 h-1.5 rounded-full bg-accent inline-block"
        />
      ))}
    </div>
  );
}

export default function Chatbot() {
  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! I'm Payal's AI assistant 🤖 Ask me anything about her work, skills, or how to reach her!",
      time: new Date(),
    },
  ]);
  const [input, setInput]     = useState("");
  const [typing, setTyping]   = useState(false);
  const bottomRef             = useRef(null);
  const inputRef              = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const send = useCallback((text) => {
    const q = text.trim();
    if (!q) return;
    const now = new Date();
    setMessages((m) => [...m, { from: "user", text: q, time: now }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: getResponse(q), time: new Date() }]);
    }, 900 + Math.random() * 400);
  }, []);

  return (
    <>
      {/* FAB */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 p-3.5 rounded-2xl bg-gradient-accent text-white shadow-2xl cursor-pointer"
        style={{ boxShadow: "0 8px 32px rgba(124,92,191,0.45), 0 2px 8px rgba(0,0,0,0.25)" }}
        aria-label={open ? "Close chat" : "Chat with Payal's AI assistant"}
        aria-expanded={open}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <HiXMark size={21} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <HiChatBubbleLeftRight size={21} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with Payal's AI assistant"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed bottom-20 right-4 sm:bottom-20 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 chatbot-window glass shadow-2xl flex flex-col overflow-hidden"
            style={{ maxHeight: "min(520px, calc(100dvh - 100px))" }}
          >
            {/* Header */}
            <div className="px-5 py-3.5 bg-gradient-accent text-white flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm shrink-0">
                🤖
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm leading-none">Ask About Payal</p>
                <p className="text-[11px] opacity-75 mt-0.5">AI Assistant · Always Online</p>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-none">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`flex flex-col gap-0.5 ${msg.from === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                      msg.from === "user"
                        ? "bg-gradient-accent text-white rounded-br-sm"
                        : "bot-bubble glass-subtle text-foreground-heading rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-foreground/35 px-1">
                    {formatTime(msg.time)}
                  </span>
                </motion.div>
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="flex items-start"
                  >
                    <TypingDots />
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* Suggestions (shown only at start) */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="px-2.5 py-1 rounded-full text-[10px] glass-subtle text-accent border border-accent/20 hover:bg-accent-soft transition-all cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="p-3 border-t border-white/10 flex gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything…"
                disabled={typing}
                className="flex-1 px-3 py-2 rounded-xl glass-subtle text-foreground-heading placeholder:text-foreground/40 text-xs outline-none border border-transparent focus:border-accent/40 transition-all bg-transparent disabled:opacity-50"
                aria-label="Chat input"
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || typing}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                className="p-2.5 rounded-xl bg-gradient-accent text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                aria-label="Send message"
              >
                <HiPaperAirplane size={14} />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
