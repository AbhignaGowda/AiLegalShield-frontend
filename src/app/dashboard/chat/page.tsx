"use client";

import ContractChat from "@/components/ContractChat";

export default function ChatPage() {
  return (
    <div className="h-[calc(100vh-100px)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-4">
         <h1 className="text-3xl font-bold mb-2">Legal Assistant</h1>
         <p className="text-gray-400">Chat with the AI to clarify clauses or ask legal questions.</p>
      </div>

      <ContractChat className="flex-1" />
    </div>
  );
}
