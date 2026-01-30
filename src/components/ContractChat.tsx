"use client";

import { useState, useRef, useEffect } from "react";
import { apiRequest } from "@/lib/api";
import { Send, User, Bot, Sparkles, Loader2 } from "lucide-react";
import clsx from "clsx";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ContractChat({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "I've analyzed the document. You can ask me specific questions about clauses, risks, or liabilities."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userMessage = query.trim();
    setQuery("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const searchParams = new URLSearchParams({ query: userMessage });
      const response = await apiRequest(`/chat/?${searchParams.toString()}`, {
        method: "POST"
      });

      const messageContent = typeof response === "string" ? response : response.reply || JSON.stringify(response);
      setMessages((prev) => [...prev, { role: "assistant", content: messageContent }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I encountered an error answering that. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={clsx("flex flex-col h-[600px] w-full", className)}>
      <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-accent" />
        <h3 className="font-semibold text-white">AI Legal Assistant</h3>
      </div>

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/10 ${msg.role === "user" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                }`}
            >
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed shadow-sm ${msg.role === "user"
                  ? "bg-primary text-white rounded-tr-sm"
                  : "bg-[#1a1a25] border border-white/10 text-zinc-300 rounded-tl-sm"
                }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-accent border border-white/10">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[#1a1a25] border border-white/10 rounded-2xl rounded-tl-sm px-5 py-3.5">
              <div className="flex space-x-2">
                <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/5 bg-white/[0.02]">
        <form onSubmit={handleSend} className="relative flex items-center gap-3">
          <input
            type="text"
            className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3.5 pr-14 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm shadow-inner"
            placeholder="Ask a question about your contract..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={!query.trim() || loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-all shadow-lg shadow-primary/20"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}
