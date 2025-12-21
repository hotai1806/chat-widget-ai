import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useChat } from "@/hook/useChat";
import { ChatWindow } from "./ChatWindow";
import { Button } from "@/components/ui/Button";

export function ChatWidget() {
  const { isOpen, isMinimized, openChat, maximizeChat } = useChat();

  // If minimized, we still show the chat window but maybe hidden or collapsed?
  // Actually, usually minimized means header only or just the bubble.
  // Let's assume:
  // Closed: Only Launcher Bubble
  // Open: Chat Window
  // Minimized: Chat Window but collapsed to header (optional, or just treat minimized as close for now or header only)
  
  // The state allows isMinimized and isOpen.
  // If isOpen is false, show launcher.
  // If isOpen is true, show window.
  // If isMinimized is true (and isOpen true), maybe show a smaller bar?
  
  // For simplicity:
  // !isOpen -> Launcher
  // isOpen && !isMinimized -> Full Window
  // isOpen && isMinimized -> Launcher (or a minimized bar, stick to launcher for now or just treat as closed)

  // Better UX: 
  // !isOpen -> Launcher
  // isOpen -> Window (Handle minimize inside window to basically close or shrink)
  
  const width = 380;
  const height = 600;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="origin-bottom-right"
            style={{ width, height, maxHeight: "calc(100vh - 2rem)" }}
          >
            <ChatWindow />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(!isOpen || isMinimized) && (
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              size="icon"
              className="h-14 w-14 rounded-full bg-blue-600 shadow-lg hover:bg-blue-700 text-white"
              onClick={() => {
                if (isOpen && isMinimized) {
                  maximizeChat();
                } else {
                  openChat();
                }
              }}
            >
              <MessageCircle size={30} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
