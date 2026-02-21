"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { useAuth } from "./AuthContext";

export interface Message {
    role: "user" | "assistant";
    content: string;
}

export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: number;
    updatedAt: number;
}

interface ChatContextType {
    conversations: Conversation[];
    activeConversationId: string | null;
    activeConversation: Conversation | null;
    createConversation: () => string;
    setActiveConversation: (id: string | null) => void;
    addMessage: (conversationId: string, message: Message) => void;
    deleteConversation: (id: string) => void;
    updateTitle: (id: string, title: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

function getStorageKey(userId: string) {
    return `sanatangpt_conversations_${userId}`;
}

function loadConversations(userId: string): Conversation[] {
    if (typeof window === "undefined") return [];
    try {
        const data = localStorage.getItem(getStorageKey(userId));
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

function saveConversations(userId: string, conversations: Conversation[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(getStorageKey(userId), JSON.stringify(conversations));
}

export function ChatProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

    // Load conversations when user changes
    useEffect(() => {
        if (user) {
            setConversations(loadConversations(user.id));
        } else {
            setConversations([]);
            setActiveConversationId(null);
        }
    }, [user]);

    // Save conversations whenever they change
    useEffect(() => {
        if (user && conversations.length > 0) {
            saveConversations(user.id, conversations);
        }
    }, [user, conversations]);

    const activeConversation = conversations.find((c) => c.id === activeConversationId) ?? null;

    const createConversation = useCallback(() => {
        const id = `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        const newConv: Conversation = {
            id,
            title: "New Conversation",
            messages: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveConversationId(id);
        return id;
    }, []);

    const addMessage = useCallback((conversationId: string, message: Message) => {
        setConversations((prev) =>
            prev.map((conv) => {
                if (conv.id !== conversationId) return conv;
                const updated = {
                    ...conv,
                    messages: [...conv.messages, message],
                    updatedAt: Date.now(),
                };
                // Auto-title from first user message
                if (message.role === "user" && conv.messages.length === 0) {
                    updated.title = message.content.slice(0, 50) + (message.content.length > 50 ? "…" : "");
                }
                return updated;
            })
        );
    }, []);

    const deleteConversation = useCallback((id: string) => {
        setConversations((prev) => prev.filter((c) => c.id !== id));
        setActiveConversationId((current) => (current === id ? null : current));
        if (user) {
            // Also update storage immediately for deletions
            setConversations((prev) => {
                const updated = prev.filter((c) => c.id !== id);
                saveConversations(user.id, updated);
                return updated;
            });
        }
    }, [user]);

    const updateTitle = useCallback((id: string, title: string) => {
        setConversations((prev) =>
            prev.map((c) => (c.id === id ? { ...c, title } : c))
        );
    }, []);

    return (
        <ChatContext.Provider
            value={{
                conversations,
                activeConversationId,
                activeConversation,
                createConversation,
                setActiveConversation: setActiveConversationId,
                addMessage,
                deleteConversation,
                updateTitle,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) throw new Error("useChat must be used within ChatProvider");
    return context;
}
