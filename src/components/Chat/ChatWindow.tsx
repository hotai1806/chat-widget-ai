import { useEffect, useRef } from "react";
import { useChat } from "@/hook/useChat";
import { ChatHeader } from "./ChatHeader";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { cn } from "@/lib/utils";

export function ChatWindow() {
  const {
    messages,
    currentInput,
    isTyping,
    updateInput,
    sendMessage,
    closeChat,
    minimizeChat,
  } = useChat();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (currentInput.trim()) {
      sendMessage(currentInput);
    }
  };

  return (
    <div className="flex flex-col w-full h-full bg-slate-50 shadow-2xl rounded-lg overflow-hidden border border-gray-200">
      <ChatHeader onMinimize={minimizeChat} onClose={closeChat} />
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 space-y-2">
            <p className="text-sm">Welcome! How can I help you today?</p>
          </div>
        )}
        
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        
        {isTyping && (
          <div className="flex items-center gap-2 text-gray-500 text-xs ml-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        value={currentInput}
        onChange={updateInput}
        onSend={handleSend}
        isLoading={isTyping}
      />
    </div>
  );
}
