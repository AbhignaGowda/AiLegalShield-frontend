"use client";

import { useState, useRef, useEffect } from "react";
import { apiRequest } from "@/lib/api";
import { Send, User, Bot, Sparkles } from "lucide-react";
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
    <div className={clsx("flex flex-col h-[500px] glass-panel overflow-hidden", className)}>
        <div className="p-4 border-b border-card-border bg-[#0a0a0f]/50 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h3 className="font-semibold">AI Legal Assistant</h3>
        </div>

        {/* Messages Area */}
        <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-black/20"
        >
            {messages.map((msg, idx) => (
                <div 
                    key={idx} 
                    className={`flex items-start gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                    <div 
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            msg.role === "user" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                        }`}
                    >
                        {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    
                    <div 
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            msg.role === "user" 
                                ? "bg-primary text-white rounded-tr-none" 
                                : "bg-card-border/80 text-gray-200 rounded-tl-none"
                        }`}
                    >
                        {msg.content}
                    </div>
                </div>
            ))}
            
            {loading && (
                <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-accent">
                        <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-card-border/50 rounded-2xl rounded-tl-none px-4 py-3">
                        <div className="flex space-x-2">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-card-border bg-[#0a0a0f]/50">
            <form onSubmit={handleSend} className="relative flex items-center gap-2">
                <input 
                    type="text" 
                    className="input pr-12 py-3 bg-background/50 border-card-border focus:bg-background transition-all text-sm"
                    placeholder="Ask a question about your contract..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={loading}
                />
                <button 
                    type="submit" 
                    disabled={!query.trim() || loading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-colors"
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    </div>
  );
}
