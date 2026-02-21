"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type Tab = "login" | "signup";

interface AuthModalProps {
    onClose?: () => void;
}

export default function AuthModal({ onClose }: AuthModalProps) {
    const { signIn, signUp } = useAuth();
    const [tab, setTab] = useState<Tab>("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [signupSuccess, setSignupSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (tab === "signup") {
            if (!name.trim()) {
                setError("Please enter your name");
                setLoading(false);
                return;
            }
            const { error } = await signUp(email, password, name);
            if (error) {
                setError(error);
            } else {
                setSignupSuccess(true);
            }
        } else {
            const { error } = await signIn(email, password);
            if (error) {
                setError(error);
            }
        }
        setLoading(false);
    };

    const switchTab = (t: Tab) => {
        setTab(t);
        setError("");
        setSignupSuccess(false);
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={(e) => {
                if (e.target === e.currentTarget && onClose) onClose();
            }}
        >
            <motion.div
                className="w-full max-w-md bg-[#111] border border-white/[0.06] rounded-2xl overflow-hidden shadow-2xl relative"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                {/* Close Button */}
                {onClose && (
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-all cursor-pointer z-10"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}

                {/* Header */}
                <div className="text-center pt-10 pb-6 px-8">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-gold" />
                        <h1 className="font-display text-3xl font-bold text-gold-gradient">SanatanGPT</h1>
                        <Sparkles className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-text-muted text-sm">Ancient Wisdom for Modern Chaos</p>
                </div>

                {/* Tab Switcher */}
                <div className="flex mx-8 mb-6 bg-surface rounded-xl p-1">
                    {(["login", "signup"] as Tab[]).map((t) => (
                        <button
                            key={t}
                            onClick={() => switchTab(t)}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer ${tab === t
                                ? "bg-gold/15 text-gold border border-gold/20"
                                : "text-text-muted hover:text-text"
                                }`}
                        >
                            {t === "login" ? "Sign In" : "Sign Up"}
                        </button>
                    ))}
                </div>

                {/* Form */}
                {signupSuccess ? (
                    <motion.div
                        className="px-8 pb-10 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-green-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-text mb-2">Check your email</h3>
                        <p className="text-text-muted text-sm">
                            We&apos;ve sent a confirmation link to <strong className="text-text">{email}</strong>.
                            Click the link to activate your account.
                        </p>
                        <button
                            onClick={() => switchTab("login")}
                            className="mt-6 text-gold text-sm hover:underline cursor-pointer"
                        >
                            ← Back to Sign In
                        </button>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
                        <AnimatePresence mode="wait">
                            {tab === "signup" && (
                                <motion.div
                                    key="name"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <label className="block text-xs text-text-muted mb-1.5 uppercase tracking-wider">Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/40" />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Your name"
                                            className="w-full bg-surface border border-white/[0.06] rounded-xl pl-11 pr-4 py-3
                                 text-text text-sm placeholder:text-text-muted/30
                                 focus:outline-none focus:border-gold/30 focus:ring-1 focus:ring-gold/10
                                 transition-all duration-300"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div>
                            <label className="block text-xs text-text-muted mb-1.5 uppercase tracking-wider">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/40" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                    className="w-full bg-surface border border-white/[0.06] rounded-xl pl-11 pr-4 py-3
                             text-text text-sm placeholder:text-text-muted/30
                             focus:outline-none focus:border-gold/30 focus:ring-1 focus:ring-gold/10
                             transition-all duration-300"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs text-text-muted mb-1.5 uppercase tracking-wider">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/40" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                    className="w-full bg-surface border border-white/[0.06] rounded-xl pl-11 pr-4 py-3
                             text-text text-sm placeholder:text-text-muted/30
                             focus:outline-none focus:border-gold/30 focus:ring-1 focus:ring-gold/10
                             transition-all duration-300"
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.p
                                className="text-red-400 text-xs text-center bg-red-400/5 border border-red-400/10 rounded-lg py-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                {error}
                            </motion.p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-xl font-medium text-sm
                         bg-gradient-to-r from-gold/80 to-gold text-black
                         hover:from-gold hover:to-gold-light
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300 cursor-pointer
                         flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : tab === "login" ? (
                                "Sign In"
                            ) : (
                                "Create Account"
                            )}
                        </button>
                    </form>
                )}
            </motion.div>
        </div>
    );
}
