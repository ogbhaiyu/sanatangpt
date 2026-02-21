"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    MessageSquare,
    Trash2,
    LogOut,
    PanelLeftClose,
    PanelLeft,
    User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useChat } from "@/context/ChatContext";

export default function Sidebar() {
    const { user, signOut } = useAuth();
    const {
        conversations,
        activeConversationId,
        createConversation,
        setActiveConversation,
        deleteConversation,
    } = useChat();
    const [isOpen, setIsOpen] = useState(true);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const handleNewChat = () => {
        createConversation();
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        deleteConversation(id);
    };

    // Group conversations by time
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const groups: { label: string; items: typeof conversations }[] = [];
    const todayItems = conversations.filter((c) => c.updatedAt >= today.getTime());
    const yesterdayItems = conversations.filter(
        (c) => c.updatedAt >= yesterday.getTime() && c.updatedAt < today.getTime()
    );
    const weekItems = conversations.filter(
        (c) => c.updatedAt >= weekAgo.getTime() && c.updatedAt < yesterday.getTime()
    );
    const olderItems = conversations.filter((c) => c.updatedAt < weekAgo.getTime());

    if (todayItems.length) groups.push({ label: "Today", items: todayItems });
    if (yesterdayItems.length) groups.push({ label: "Yesterday", items: yesterdayItems });
    if (weekItems.length) groups.push({ label: "This Week", items: weekItems });
    if (olderItems.length) groups.push({ label: "Older", items: olderItems });

    const userName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";

    return (
        <>
            {/* Mobile toggle - Only show when sidebar is closed */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed top-4 left-4 z-30 md:hidden w-10 h-10 rounded-xl bg-surface border border-white/[0.06]
                       flex items-center justify-center text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                    <PanelLeft className="w-5 h-5" />
                </button>
            )}

            {/* Mobile Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <motion.aside
                        className="fixed inset-y-0 left-0 md:relative z-40 h-[100dvh] w-[280px] flex-shrink-0 bg-[#0F0F0F] border-r border-white/[0.04]
                       flex flex-col"
                        initial={{ x: -280, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -280, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        {/* Header */}
                        <div className="p-4 flex items-center justify-between border-b border-white/[0.04]">
                            <div className="flex items-center gap-2">
                                <span className="font-display text-lg text-gold-gradient font-semibold">SanatanGPT</span>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-lg flex items-center justify-center
                           text-text-muted hover:text-text hover:bg-surface transition-all cursor-pointer"
                            >
                                <PanelLeftClose className="w-4 h-4" />
                            </button>
                        </div>

                        {/* New Chat Button */}
                        <div className="p-3">
                            <button
                                onClick={handleNewChat}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl
                           border border-gold/15 bg-gold/[0.04] text-text
                           hover:bg-gold/[0.08] hover:border-gold/25
                           transition-all duration-300 cursor-pointer group"
                            >
                                <Plus className="w-4 h-4 text-gold group-hover:rotate-90 transition-transform duration-300" />
                                <span className="text-sm font-medium">New Chat</span>
                            </button>
                        </div>

                        {/* Conversations */}
                        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-4">
                            {groups.map((group) => (
                                <div key={group.label}>
                                    <p className="text-[10px] uppercase tracking-widest text-text-muted/40 font-medium px-2 mb-1.5">
                                        {group.label}
                                    </p>
                                    <div className="space-y-0.5">
                                        {group.items.map((conv) => (
                                            <div
                                                key={conv.id}
                                                onClick={() => setActiveConversation(conv.id)}
                                                onMouseEnter={() => setHoveredId(conv.id)}
                                                onMouseLeave={() => setHoveredId(null)}
                                                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group ${activeConversationId === conv.id
                                                    ? "bg-gold/[0.12] text-text border border-gold/20 shadow-[0_0_10px_rgba(212,175,55,0.05)]"
                                                    : "text-text-muted hover:bg-surface-light border border-transparent hover:border-white/[0.04] hover:text-text"
                                                    }`}
                                            >
                                                <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 opacity-40" />
                                                <span className="text-sm truncate flex-1">{conv.title}</span>
                                                {hoveredId === conv.id && (
                                                    <motion.button
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        onClick={(e) => handleDelete(e, conv.id)}
                                                        className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-md
                                       hover:bg-red-500/10 text-text-muted hover:text-red-400
                                       transition-colors cursor-pointer"
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </motion.button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {conversations.length === 0 && (
                                <div className="text-center py-12 text-text-muted/30">
                                    <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-30" />
                                    <p className="text-xs">No conversations yet</p>
                                    <p className="text-xs mt-1">Start a new chat above</p>
                                </div>
                            )}
                        </div>

                        {/* User Profile */}
                        <div className="p-3 border-t border-white/[0.04]">
                            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface/50">
                                <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/20 flex items-center justify-center">
                                    <User className="w-4 h-4 text-gold" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-text truncate">{userName}</p>
                                    <p className="text-[10px] text-text-muted truncate">{user?.email}</p>
                                </div>
                                <button
                                    onClick={signOut}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center
                             text-text-muted hover:text-red-400 hover:bg-red-400/5
                             transition-all cursor-pointer"
                                    title="Sign Out"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Collapsed state toggle — desktop only */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="hidden md:flex fixed top-4 left-4 z-50 w-10 h-10 rounded-xl
                     bg-surface border border-white/[0.06]
                     items-center justify-center text-text-muted hover:text-text
                     transition-colors cursor-pointer"
                >
                    <PanelLeft className="w-5 h-5" />
                </button>
            )}
        </>
    );
}
