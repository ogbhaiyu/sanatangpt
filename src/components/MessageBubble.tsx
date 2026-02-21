"use client";

import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

import TypewriterText from "./TypewriterText";

interface MessageBubbleProps {
    role: "user" | "assistant";
    content: string;
    isStreaming?: boolean;
}

export default function MessageBubble({ role, content, isStreaming }: MessageBubbleProps) {
    const isUser = role === "user";

    return (
        <motion.div
            className={`flex gap-5 max-w-3xl mx-auto w-full px-4 mb-8 ${isUser ? "flex-row-reverse opacity-80" : "flex-row"}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {/* Avatar only for AI to maintain focus */}
            {!isUser && (
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mt-1 bg-surface-light border border-gold/20 text-gold shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                    <Bot className="w-5 h-5" />
                </div>
            )}

            {/* Message Layout */}
            {isUser ? (
                // USER MESSAGE: Subtle and discrete right-aligned bubble
                <div className="flex-1 flex justify-end">
                    <div className="rounded-2xl px-5 py-3 text-[14px] leading-relaxed max-w-[85%] bg-surface-light border border-white/[0.04] text-text-muted/80 rounded-tr-sm text-left shadow-lg">
                        <div className="whitespace-pre-wrap">{content}</div>
                    </div>
                </div>
            ) : (
                // AI MESSAGE: Elegant, scriptural text reading beautifully across the canvas without a bounding bubble
                <div className="flex-1 flex justify-start">
                    <div className="py-2 text-[17px] leading-[1.9] max-w-[95%] text-gold/85">
                        <div className="message-content break-words font-display tracking-wide">
                            <TypewriterText content={content} isStreaming={isStreaming} />
                        </div>
                        {isStreaming && (
                            <motion.span
                                className="inline-block w-2 h-2 rounded-full bg-gold/50 ml-2 align-middle shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                                animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.1, 0.9] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            />
                        )}
                    </div>
                </div>
            )}
        </motion.div>
    );
}
