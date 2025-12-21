import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  sendMessage as sendMessageAction,
  loadRAGData,
  setMinimized,
  setOpen,
  setCurrentInput,
  clearMessages,
  addMessage,
} from "@/store/chatSlice";
import { Message } from "@/types/chat";
import toast from "react-hot-toast";

export const useChat = () => {
  const dispatch = useAppDispatch();
  const {
    messages,
    isTyping,
    isMinimized,
    isOpen,
    ragData,
    currentInput,
    config,
  } = useAppSelector((state) => state.chat);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isTyping) return;

      try {
        await dispatch(sendMessageAction(content)).unwrap();
      } catch (error) {
        toast.error("Failed to send message");
      }
    },
    [dispatch, isTyping]
  );

  const openChat = useCallback(() => {
    dispatch(setOpen(true));
  }, [dispatch]);

  const closeChat = useCallback(() => {
    dispatch(setOpen(false));
  }, [dispatch]);

  const minimizeChat = useCallback(() => {
    dispatch(setMinimized(true));
  }, [dispatch]);

  const maximizeChat = useCallback(() => {
    dispatch(setMinimized(false));
  }, [dispatch]);

  const updateInput = useCallback(
    (value: string) => {
      dispatch(setCurrentInput(value));
    },
    [dispatch]
  );

  const clearChat = useCallback(() => {
    dispatch(clearMessages());
  }, [dispatch]);

  const loadKnowledgeBase = useCallback(
    async (data?: any[]) => {
      try {
        await dispatch(loadRAGData(data)).unwrap();
        toast.success("Knowledge base loaded");
      } catch (error) {
        toast.error("Failed to load knowledge base");
      }
    },
    [dispatch]
  );

  const addSystemMessage = useCallback(
    (content: string) => {
      const message: Message = {
        id: generateId(),
        type: "system",
        content,
        timestamp: new Date().toISOString(),
      };
      dispatch(addMessage(message));
    },
    [dispatch]
  );

  // Auto-load RAG data on mount
  useEffect(() => {
    if (ragData.length === 0) {
      loadKnowledgeBase();
    }
  }, [ragData.length, loadKnowledgeBase]);

  return {
    // State
    messages,
    isTyping,
    isMinimized,
    isOpen,
    ragData,
    currentInput,
    config,

    // Actions
    sendMessage,
    openChat,
    closeChat,
    minimizeChat,
    maximizeChat,
    updateInput,
    clearChat,
    loadKnowledgeBase,
    addSystemMessage,
  };
};

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}
