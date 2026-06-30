import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export default function QuickInquiry() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi there! Welcome to the SMU Campus Portal. How can I help you discover academic programmes, rankings, or events today? 🏛️",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const suggestedQuestions = [
    "What are the BBM requirements?",
    "Tell me about Subject Rankings",
    "Global Summer Programme dates?",
    "What are the key Research pillars?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI / Portal chatbot thinking
    setTimeout(() => {
      let botText = "Thank you for asking! I'm checking our official directories now...";
      const q = textToSend.toLowerCase();

      if (q.includes("bbm") || q.includes("business") || q.includes("requirements")) {
        botText = "The Bachelor of Business Management (BBM) at Lee Kong Chian School of Business is a 4-year broad-based program. Entry requires strong high school or A-Level equivalent results, SAT/ACT coordinates, and a holistic interview. Would you like to launch an Admissions ticket?";
      } else if (q.includes("ranking") || q.includes("subject") || q.includes("top 40")) {
        botText = "In the 2026 Subject Rankings, SMU's Business & Management studies achieved Top 40 Globally and Top 10 in Asia! Computer Science is placed comfortably in the Top 100 with highly competitive research publications.";
      } else if (q.includes("summer") || q.includes("global summer") || q.includes("programme")) {
        botText = "The 4-week credit-bearing Global Summer Programme runs from July 1 to July 28, 2026. It focuses on Asia-specific commerce insights, sustainable systems, and digital intelligence. Applications close early June!";
      } else if (q.includes("research") || q.includes("pillars") || q.includes("challenges")) {
        botText = "SMU research focuses on three key societal pillars: Digital Transformation, Growth in Asia, and Sustainable Living. Each domain leads multiple high-impact projects alongside international labs.";
      } else {
        botText = "I've recorded your question: '" + textToSend + "'. You can also submit this directly to admissions@smu.edu.sg or click 'Apply Now' to set up a chat session with an academic advisor.";
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: botText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Action Button (FAB) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-institutional-navy text-white hover:bg-prestige-gold rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-all cursor-pointer group border border-white/10"
          aria-label="Student Inquiry Chat"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 animate-pulse" />}
        </button>
      </div>

      {/* Inquiry Chat Panel Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[90vw] sm:w-[380px] h-[500px] bg-white border border-surface-tan rounded-lg shadow-2xl z-40 flex flex-col justify-between overflow-hidden text-institutional-navy"
          >
            {/* Header */}
            <div className="bg-institutional-navy text-white p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-prestige-gold animate-bounce" />
                <div>
                  <h4 className="font-bold text-sm font-display">SMU Portal Chatbot</h4>
                  <span className="block text-[10px] text-surface-dim font-body">Ask about Admissions &amp; Campus</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-full text-white/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-warm-white">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3.5 py-2 text-xs leading-relaxed font-body shadow-xs ${
                      msg.sender === "user"
                        ? "bg-prestige-gold text-white rounded-br-none"
                        : "bg-white border border-surface-tan text-institutional-navy rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-surface-tan rounded-lg px-4 py-2.5 rounded-bl-none shadow-xs text-xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-prestige-gold rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-prestige-gold rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-prestige-gold rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions & Text Input Form */}
            <div className="p-3 border-t border-surface-tan/40 bg-white space-y-2.5">
              {/* Suggestion tags */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="whitespace-nowrap bg-surface-tan/30 text-[10px] font-bold text-institutional-navy/90 border border-surface-tan/60 px-2.5 py-1 rounded hover:bg-surface-tan transition-colors shrink-0 font-body"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Type your question..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="flex-1 bg-warm-white border border-surface-tan rounded-md px-3 py-1.5 text-xs focus:outline-none focus:border-prestige-gold font-body"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="p-1.5 bg-institutional-navy text-white hover:bg-prestige-gold rounded-md disabled:opacity-40 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
