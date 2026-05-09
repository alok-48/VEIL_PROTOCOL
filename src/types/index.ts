export type MessageRole = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
}

export interface AnalysisState {
  depthScore: number; // 1 to 10
  contradictionsDetected: string[];
  coreBeliefs: string[];
  unresolvedLogic: string[];
}

export interface Mode {
  isSocratic: boolean;
}
