"use client";

import { useEffect, useRef } from "react";
import { ChatMessage } from "@/types";
import GlitchText from "./GlitchText";

interface TerminalProps {
  messages: ChatMessage[];
  input: string;
  setInput: (val: string) => void;
  handleSendMessage: () => void;
  isLoading: boolean;
  depthScore: number;
  hasContradiction: boolean;
}

export default function Terminal({ 
  messages, 
  input, 
  setInput, 
  handleSendMessage, 
  isLoading,
  depthScore,
  hasContradiction
}: TerminalProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 h-full flex flex-col p-6 md:p-12 lg:p-24 overflow-y-auto relative font-terminal text-lg md:text-xl lg:text-2xl leading-relaxed max-w-4xl">
      
      <div className="flex-1 flex flex-col gap-12 pb-24">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col gap-2 ${msg.role === 'user' ? 'opacity-80' : 'opacity-100'}`}>
            <span className="text-veil-gray text-sm md:text-base tracking-widest uppercase mb-2">
              {msg.role === 'user' ? 'USER:' : 'VEIL_PROTOCOL:'}
            </span>
            <div className="whitespace-pre-wrap">
              {msg.role === 'assistant' ? (
                <GlitchText 
                  text={msg.content} 
                  active={hasContradiction || depthScore < 3} 
                  intensity={hasContradiction ? "high" : "low"} 
                />
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex flex-col gap-2 opacity-70">
            <span className="text-veil-gray text-sm md:text-base tracking-widest uppercase mb-2">VEIL_PROTOCOL:</span>
            <span><span className="terminal-cursor"></span></span>
          </div>
        )}
        
        <div ref={bottomRef} />
      </div>

      <div className="fixed bottom-0 left-0 right-0 md:relative md:w-full bg-veil-black/90 p-6 md:p-0 backdrop-blur-sm z-20 md:bg-transparent">
        <div className="flex items-start gap-4">
          <span className="text-veil-gray mt-1">{">"}</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className="w-full bg-transparent border-none outline-none resize-none font-terminal text-lg md:text-xl lg:text-2xl text-veil-white placeholder:text-veil-gray/50"
            rows={1}
            placeholder="type your reasoning..."
            style={{ minHeight: '2.5rem' }}
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}
