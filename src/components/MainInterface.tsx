"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage, AnalysisState } from "@/types";
import Terminal from "./Terminal";
import SidePanel from "./SidePanel";
import { Terminal as TerminalIcon, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function MainInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: "system-1",
    role: "assistant",
    content: "INITIALIZING VEIL_PROTOCOL...\nSCANNING ASSUMPTIONS...\nMAPPING COGNITIVE STRUCTURES...\nACCESS GRANTED.\n\nType your reasoning."
  }]);
  
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSocratic, setIsSocratic] = useState(true);
  
  const [analysis, setAnalysis] = useState<AnalysisState>({
    depthScore: 1,
    contradictionsDetected: [],
    coreBeliefs: ["Unknown framework"],
    unresolvedLogic: []
  });

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].filter(m => m.id !== "system-1"), // Skip initial boot message for API
          isSocratic
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("API Error Details:", errorData);
        throw new Error(errorData.error || "Network response was not ok");
      }
      
      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      if (data.analysis) {
        setAnalysis(data.analysis);
      }
      
    } catch (error) {
      console.error("Error communicating with Veil:", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: "assistant",
        content: "SYSTEM ERROR: COGNITIVE OVERLOAD OR CONNECTION FAILURE."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col md:flex-row relative z-10">
      {/* Top Nav / Mode Toggle for Mobile */}
      <div className="absolute top-4 right-4 z-50 flex gap-4 text-xs font-mono">
        <button 
          onClick={() => setIsSocratic(false)}
          className={`flex items-center gap-2 px-3 py-1 border transition-colors ${!isSocratic ? 'border-veil-white text-veil-white bg-veil-white/10' : 'border-veil-gray/30 text-veil-gray hover:border-veil-gray'}`}
        >
          <Cpu size={14} /> NORMAL
        </button>
        <button 
          onClick={() => setIsSocratic(true)}
          className={`flex items-center gap-2 px-3 py-1 border transition-colors ${isSocratic ? 'border-veil-red text-veil-red bg-veil-red/10 crt-effect' : 'border-veil-gray/30 text-veil-gray hover:border-veil-gray'}`}
        >
          <TerminalIcon size={14} /> SOCRATIC
        </button>
      </div>

      <Terminal 
        messages={messages} 
        input={input}
        setInput={setInput}
        handleSendMessage={handleSendMessage}
        isLoading={isLoading}
        depthScore={analysis.depthScore}
        hasContradiction={analysis.contradictionsDetected.length > 0}
      />
      
      <SidePanel analysis={analysis} isSocratic={isSocratic} />
    </div>
  );
}
