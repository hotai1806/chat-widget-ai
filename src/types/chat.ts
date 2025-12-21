// ==================================================
// src/types/chat.ts
export interface Message {
  id: string;
  type: "user" | "ai" | "system";
  content: string;
  sources?: string[];
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface RAGChunk {
  id: string;
  source: string;
  content: string;
  embedding: Record<string, number>;
  timestamp?: string;
  metadata?: Record<string, any>;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  isMinimized: boolean;
  isOpen: boolean;
  ragData: RAGChunk[];
  currentInput: string;
  config: ChatConfig;
}

export interface ChatConfig {
  theme: "default" | "dark" | "minimal";
  apiEndpoint: string;
  apiKey: string;
  position: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  enableNotifications: boolean;
  maxMessages: number;
}

export interface ApiResponse {
  response: string;
  sources?: string[];
  error?: string;
}
