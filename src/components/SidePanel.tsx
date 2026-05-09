"use client";

import { AnalysisState } from "@/types";
import SymbolEvolver from "./SymbolEvolver";
import { motion } from "framer-motion";

interface SidePanelProps {
  analysis: AnalysisState;
  isSocratic: boolean;
}

export default function SidePanel({ analysis, isSocratic }: SidePanelProps) {
  if (!isSocratic) {
    return (
      <div className="w-full md:w-80 lg:w-96 border-t md:border-t-0 md:border-l border-veil-gray/20 bg-veil-black/50 p-6 md:p-8 flex flex-col justify-center items-center text-veil-gray font-mono text-sm">
        <span className="opacity-50">ANALYSIS MODULE OFFLINE</span>
      </div>
    );
  }

  return (
    <div className="w-full md:w-80 lg:w-96 border-t md:border-t-0 md:border-l border-veil-gray/20 bg-veil-black/50 p-6 md:p-8 flex flex-col gap-8 font-mono text-xs md:text-sm overflow-y-auto">
      
      <div className="flex flex-col items-center justify-center py-8 border-b border-veil-gray/20">
        <SymbolEvolver depthScore={analysis.depthScore} />
        <div className="mt-4 text-veil-gray tracking-widest uppercase text-[10px]">Cognitive Depth</div>
        <div className="text-veil-white text-xl mt-1">{analysis.depthScore} / 10</div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-veil-gray uppercase tracking-widest text-[10px] border-b border-veil-gray/20 pb-2">Core Beliefs Detected</h3>
        <ul className="flex flex-col gap-2">
          {analysis.coreBeliefs.length > 0 ? (
            analysis.coreBeliefs.map((belief, idx) => (
              <li key={idx} className="text-veil-white/80 before:content-['>'] before:mr-2 before:text-veil-green before:opacity-70 flex">
                <span>{belief}</span>
              </li>
            ))
          ) : (
            <li className="text-veil-gray italic">Scanning...</li>
          )}
        </ul>
      </div>

      {analysis.contradictionsDetected.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-3 p-4 border border-veil-red/30 bg-veil-red/5"
        >
          <h3 className="text-veil-red uppercase tracking-widest text-[10px] flex items-center gap-2">
            <span className="w-2 h-2 bg-veil-red rounded-full animate-pulse"></span>
            Contradictions
          </h3>
          <ul className="flex flex-col gap-2 text-veil-red/90">
            {analysis.contradictionsDetected.map((contra, idx) => (
              <li key={idx} className="before:content-['!'] before:mr-2 flex">
                <span>{contra}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {analysis.unresolvedLogic.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="text-veil-gray uppercase tracking-widest text-[10px] border-b border-veil-gray/20 pb-2">Unresolved Logic</h3>
          <ul className="flex flex-col gap-2">
            {analysis.unresolvedLogic.map((logic, idx) => (
              <li key={idx} className="text-veil-white/60 before:content-['?'] before:mr-2 before:text-veil-gray flex">
                <span>{logic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}
