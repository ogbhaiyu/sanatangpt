"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { AuthProvider } from "@/context/AuthContext";
import { ChatProvider } from "@/context/ChatContext";
import AuthModal from "@/components/AuthModal";
import Sidebar from "@/components/Sidebar";
import ChatInterface from "@/components/ChatInterface";
import LandingPage from "@/components/LandingPage";

function AppContent() {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  if (loading) {
    return (
      <div className="h-[100dvh] flex items-center justify-center bg-background w-full">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          <p className="text-text-muted text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative">
        <LandingPage onStartChat={() => setShowAuth(true)} />
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </div>
    );
  }

  return (
    <ChatProvider>
      <div className="flex h-[100dvh] bg-background overflow-hidden relative w-full w-screen">
        <Sidebar />
        <ChatInterface />
      </div>
    </ChatProvider>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
