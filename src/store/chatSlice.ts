// src/store/chatSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  Message,
  RAGChunk,
  ChatState,
  ChatConfig,
  ApiResponse,
} from "@/types/chat";
import { chatAPI } from "@/lib/api";
import { generateId } from "@/lib/utils";

const initialState: ChatState = {
  messages: [],
  isTyping: false,
  isMinimized: false,
  isOpen: false,
  ragData: [],
  currentInput: "",
  config: {
    theme: "default",
    apiEndpoint: "/api/chat",
    apiKey: "",
    position: "bottom-right",
    enableNotifications: true,
    maxMessages: 100,
  },
};

// Async thunks
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (content: string, { getState, dispatch }) => {
    const state = getState() as { chat: ChatState };
    const { ragData, config } = state.chat;

    // Add user message immediately
    const userMessage: Message = {
      id: generateId(),
      type: "user",
      content,
      timestamp: new Date().toISOString(),
    };

    dispatch(addMessage(userMessage));
    dispatch(setTyping(true));

    try {
      const response = await chatAPI.sendMessage({
        message: content,
        ragData,
        config,
      });

      const aiMessage: Message = {
        id: generateId(),
        type: "ai",
        content: response.response,
        sources: response.sources,
        timestamp: new Date().toISOString(),
      };

      return aiMessage;
    } catch (error) {
      const errorMessage: Message = {
        id: generateId(),
        type: "ai",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date().toISOString(),
        metadata: { error: error instanceof Error ? error.message : String(error) },
      };
      return errorMessage;
    }
  }
);

export const loadRAGData = createAsyncThunk(
  "chat/loadRAGData",
  async (data?: RAGChunk[]) => {
    if (data) return data;

    // Load from API or local storage
    const response = await chatAPI.loadRAGData();
    return response;
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
      if (state.messages.length > state.config.maxMessages) {
        state.messages = state.messages.slice(-state.config.maxMessages);
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    setMinimized: (state, action: PayloadAction<boolean>) => {
      state.isMinimized = action.payload;
    },
    setOpen: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload;
    },
    setCurrentInput: (state, action: PayloadAction<string>) => {
      state.currentInput = action.payload;
    },
    updateConfig: (state, action: PayloadAction<Partial<ChatConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },
    setRAGData: (state, action: PayloadAction<RAGChunk[]>) => {
      state.ragData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload);
        state.isTyping = false;
        state.currentInput = "";
      })
      .addCase(sendMessage.rejected, (state) => {
        state.isTyping = false;
      })
      .addCase(loadRAGData.fulfilled, (state, action) => {
        state.ragData = action.payload;
      });
  },
});

export const {
  addMessage,
  clearMessages,
  setTyping,
  setMinimized,
  setOpen,
  setCurrentInput,
  updateConfig,
  setRAGData,
} = chatSlice.actions;

export default chatSlice.reducer;
