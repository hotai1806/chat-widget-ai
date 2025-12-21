"use client";

import { ChatWidget } from "@/components/Chat/ChatWidget";
import { Toaster } from "react-hot-toast";

export default function Home() {
  return (
    <main className="min-h-screen w-full pointer-events-none">
      <div className="pointer-events-auto">
        <ChatWidget />
      </div>
      <Toaster position="bottom-right" />
    </main>
  );
}
