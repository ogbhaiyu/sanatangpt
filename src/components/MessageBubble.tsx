"use client";

import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

import ReactMarkdown from "react-markdown";

interface MessageBubbleProps {
    role: "user" | "assistant";
    content: string;
    isStreaming?: boolean;
}

export default function MessageBubble({ role, content, isStreaming }: MessageBubbleProps) {
    const isUser = role === "user";

    return (
        <motion.div
            className={`flex gap-3 max-w-3xl mx-auto w-full px-4 ${isUser ? "flex-row-reverse" : "flex-row"
                }`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {/* Avatar */}
            <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${isUser
                    ? "bg-gold/20 text-gold"
                    : "bg-surface-light border border-gold/10 text-gold shadow-lg shadow-gold/5"
                    }`}
            >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Message */}
            <div className={`flex-1 flex ${isUser ? "justify-end" : "justify-start"}`}>
                <div
                    className={`rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed max-w-[90%] md:max-w-[85%] ${isUser
                        ? "bg-gold/15 text-text border border-gold/10 rounded-tr-sm text-left"
                        : "bg-surface text-text border border-white/[0.04] rounded-tl-sm shadow-xl"
                        }`}
                >
                    <div className="message-content prose-invert prose-sm max-w-none">
                        <ReactMarkdown>
                            {content}
                        </ReactMarkdown>
                    </div>
                    {isStreaming && (
                        <motion.span
                            className="inline-block w-1.5 h-4 bg-gold/60 ml-1 rounded-sm align-middle"
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                        />
                    )}
                </div>
            </div>
        </motion.div>
    );
}
