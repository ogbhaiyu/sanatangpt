"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { useChat, type Message } from "@/context/ChatContext";
import MessageBubble from "./MessageBubble";

const moods = [
    { label: "Overthinking", prompt: "I can't stop overthinking about everything in my life. My mind is constantly racing with worries. How can I find peace?" },
    { label: "Heartbroken", prompt: "I am heartbroken and struggling to move on from a painful breakup. How can I heal and find inner peace?" },
    { label: "Career Stress", prompt: "I am extremely stressed about my career and feel lost about my professional direction. What wisdom can guide me?" },
    { label: "Lack of Focus", prompt: "I have a severe lack of focus and can't concentrate on my goals. I get distracted easily. How can I discipline my mind?" },
    { label: "Angry", prompt: "I am consumed by anger and resentment towards someone. It's eating me from inside. How do I let go?" },
    { label: "Anxious", prompt: "I feel constant anxiety about the future. The uncertainty is paralyzing me. How can I find calm?" },
    { label: "Lost Purpose", prompt: "I feel like I have no purpose in life. Everything feels meaningless. How can I discover my dharma?" },
];

export default function ChatInterface() {
    const {
        activeConversation,
        activeConversationId,
        createConversation,
        addMessage,
    } = useChat();

    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [streamingContent, setStreamingContent] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const messages = activeConversation?.messages ?? [];
    const hasMessages = messages.length > 0 || !!streamingContent;
    const isLanding = !activeConversationId;

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, streamingContent]);

    // Focus input
    useEffect(() => {
        setTimeout(() => inputRef.current?.focus(), 300);
    }, [activeConversationId]);

    // Auto-resize textarea
    const handleInputChange = (value: string) => {
        setInput(value);
        if (inputRef.current) {
            inputRef.current.style.height = "auto";
            inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 150) + "px";
        }
    };

    const sendMessage = async (prompt: string, convId: string) => {
        const userMessage: Message = { role: "user", content: prompt };
        addMessage(convId, userMessage);
        setIsLoading(true);
        setStreamingContent("");

        // Build the messages array for API
        const existingMessages = convId === activeConversationId
            ? [...messages, userMessage]
            : [userMessage];

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: existingMessages.map((m) => ({ role: m.role, content: m.content })),
                }),
            });

            if (!response.ok) throw new Error("Failed");

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let fullContent = "";

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    fullContent += decoder.decode(value, { stream: true });
                    setStreamingContent(fullContent);
                }
            }

            addMessage(convId, { role: "assistant", content: fullContent });
            setStreamingContent("");
        } catch {
            addMessage(convId, {
                role: "assistant",
                content: "🙏 I apologize, but I am unable to respond at this time. Please ensure your API key is configured and try again.",
            });
            setStreamingContent("");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e?: FormEvent, overridePrompt?: string) => {
        e?.preventDefault();
        const prompt = overridePrompt || input.trim();
        if (!prompt || isLoading) return;
        setInput("");
        if (inputRef.current) inputRef.current.style.height = "auto";

        let convId = activeConversationId;
        if (!convId) {
            convId = createConversation();
        }
        await sendMessage(prompt, convId);
    };

    const handleMoodSelect = (prompt: string) => {
        handleSubmit(undefined, prompt);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    return (
        <div className="flex-1 flex flex-col h-[100dvh] bg-background relative w-full overflow-hidden">
            {/* Subtle background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-gold/[0.02] blur-[120px]" />
            </div>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto relative z-10">
                {hasMessages ? (
                    <div className="py-6 space-y-6 pb-40">
                        <AnimatePresence mode="popLayout">
                            {messages.map((msg, index) => (
                                <MessageBubble key={index} role={msg.role} content={msg.content} />
                            ))}
                        </AnimatePresence>

                        {streamingContent && (
                            <MessageBubble role="assistant" content={streamingContent} isStreaming />
                        )}

                        {isLoading && !streamingContent && (
                            <motion.div
                                className="flex gap-3 max-w-3xl mx-auto w-full px-4"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-surface-light border border-gold/10 text-gold">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                </div>
                                <div className="bg-surface border border-white/[0.04] rounded-2xl rounded-tl-sm px-5 py-4">
                                    <div className="flex gap-1.5">
                                        {[0, 0.3, 0.6].map((delay) => (
                                            <motion.div
                                                key={delay}
                                                className="w-2 h-2 bg-gold/40 rounded-full"
                                                animate={{ opacity: [0.3, 1, 0.3] }}
                                                transition={{ duration: 1.5, repeat: Infinity, delay }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>
                ) : (
                    /* Landing / Empty state */
                    <div className="h-full flex flex-col items-center justify-center px-4">
                        <motion.div
                            className="text-center max-w-2xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <h1 className="font-display text-4xl md:text-5xl font-bold text-gold-gradient">
                                    SanatanGPT
                                </h1>
                            </div>
                            <p className="text-text-muted text-lg mb-12 leading-relaxed">
                                Ancient Wisdom for Modern Chaos.{" "}
                                <span className="text-text">Ask any question.</span>
                            </p>

                            {/* Mood pills */}
                            <motion.div
                                className="flex flex-wrap justify-center gap-2.5"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                            >
                                {moods.map((mood, i) => (
                                    <motion.button
                                        key={mood.label}
                                        onClick={() => handleMoodSelect(mood.prompt)}
                                        className="px-4 py-2 rounded-full text-sm font-medium border border-gold/15 text-text-muted
                               bg-surface hover:bg-surface-light hover:border-gold/30 hover:text-gold
                               transition-all duration-300 cursor-pointer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.97 }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
                                    >
                                        {mood.label}
                                    </motion.button>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                )}
            </div>

            {/* Input bar — pinned to bottom */}
            <div className="sticky bottom-0 z-20 bg-gradient-to-t from-background via-background to-transparent pt-6 pb-4 px-4">
                <form
                    onSubmit={handleSubmit}
                    className="max-w-3xl mx-auto flex items-end gap-3 bg-surface/80 backdrop-blur-xl
                     border border-white/[0.06] rounded-2xl px-4 py-3
                     focus-within:border-gold/20 focus-within:ring-1 focus-within:ring-gold/10
                     transition-all duration-300"
                >
                    <textarea
                        ref={inputRef}
                        value={input}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="What's on your mind? Ask for guidance..."
                        disabled={isLoading}
                        rows={1}
                        className="flex-1 bg-transparent resize-none text-text text-[15px]
                       placeholder:text-text-muted/40 focus:outline-none
                       disabled:opacity-50 leading-relaxed max-h-[150px]"
                    />
                    <motion.button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="flex-shrink-0 w-10 h-10 rounded-xl bg-gold/20 border border-gold/20
                       flex items-center justify-center text-gold
                       hover:bg-gold/30 hover:border-gold/40
                       disabled:opacity-20 disabled:cursor-not-allowed
                       transition-all duration-300 cursor-pointer mb-0.5"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {isLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Send className="w-4 h-4" />
                        )}
                    </motion.button>
                </form>
                <p className="text-center text-[11px] text-text-muted/25 mt-2">
                    Guided by the wisdom of the Vedas, Bhagavad Gita & Upanishads
                </p>
            </div>
        </div>
    );
}
