import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User, Trash2, Code, Cpu, Lightbulb } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  time: string;
}

export const AIAssistantApp: React.FC = () => {
  const [inputMsg, setInputMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m_1",
      role: "assistant",
      text: "Hello! I am AL Assistant, your AI companion integrated inside AL-OS. Powered by Gemini, I can answer questions, generate code, write documents, and help manage your virtual system. How can I assist you today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = customPrompt || inputMsg;
    if (!promptToSend.trim() || loading) return;

    const userMsg: Message = {
      id: `u_${Date.now()}`,
      role: "user",
      text: promptToSend.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputMsg("");
    setLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptToSend,
          history,
        }),
      });

      const data = await res.json();
      const assistantText = data.reply || data.details || "Apologies, I encountered an issue generating a response.";

      const assistantMsg: Message = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: assistantText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: "assistant",
          text: `Error connecting to AL Assistant backend: ${err.message || "Network failure"}`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const promptChips = [
    { label: "Analyze System Performance", prompt: "Explain how AL-OS window manager and VFS work under the hood." },
    { label: "Write a React Component", prompt: "Write a modern TypeScript React hook for handling window resizing." },
    { label: "Explain Quantum Computing", prompt: "Explain quantum computing in 3 simple paragraphs with bullet points." },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* App Header */}
      <div className="h-12 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/40">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100">AL Assistant</h3>
            <p className="text-[10px] text-emerald-400 font-mono">Gemini AI Engine Connected</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([])}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition-colors"
          title="Clear Chat History"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-3 ${
              m.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`p-2 rounded-2xl flex items-center justify-center border ${
                m.role === "user"
                  ? "bg-violet-600 text-white border-violet-500"
                  : "bg-slate-900 text-violet-400 border-slate-800"
              }`}
            >
              {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[80%] space-y-1`}>
              <div
                className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20 rounded-tr-none"
                    : "bg-slate-900/90 border border-slate-800 text-slate-200 shadow-lg rounded-tl-none font-sans"
                }`}
              >
                {m.text}
              </div>
              <div
                className={`text-[10px] text-slate-500 font-mono ${
                  m.role === "user" ? "text-right" : "text-left"
                }`}
              >
                {m.time}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-slate-900 text-violet-400 border border-slate-800 animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
              <span>AL Assistant is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompt Chips */}
      {messages.length < 3 && (
        <div className="px-4 pb-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip.prompt)}
              className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 font-medium whitespace-nowrap transition-all"
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {/* Input Box */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask AL Assistant anything..."
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            disabled={loading}
            className="flex-1 bg-slate-950 border border-slate-700/60 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all"
          />
          <button
            type="submit"
            disabled={loading || !inputMsg.trim()}
            className="p-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold transition-all shadow-md shadow-violet-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
