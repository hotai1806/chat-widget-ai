import { X, Minus, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ChatHeaderProps {
  onMinimize: () => void;
  onClose: () => void;
  title?: string;
}

export function ChatHeader({ onMinimize, onClose, title = "Chat Assistant" }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-blue-600 text-white rounded-t-lg shadow-md">
      <div className="flex items-center gap-2">
        <MessageSquare size={18} />
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-blue-700 text-white"
          onClick={onMinimize}
        >
          <Minus size={14} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-blue-700 text-white"
          onClick={onClose}
        >
          <X size={14} />
        </Button>
      </div>
    </div>
  );
}
