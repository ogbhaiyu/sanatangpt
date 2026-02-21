"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type Tab = "login" | "signup" | "forgot_password";

interface AuthModalProps {
    onClose?: () => void;
}

export default function AuthModal({ onClose }: AuthModalProps) {
    const { signIn, signUp, resetPassword } = useAuth();
    const [tab, setTab] = useState<Tab>("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [signupSuccess, setSignupSuccess] = useState(false);
    const [resetSuccess, setResetSuccess] = useState(false);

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
        } else if (tab === "login") {
            const { error } = await signIn(email, password);
            if (error) {
                setError(error);
            }
        } else if (tab === "forgot_password") {
            const { error } = await resetPassword(email);
            if (error) {
                setError(error);
            } else {
                setResetSuccess(true);
            }
        }
        setLoading(false);
    };

    const switchTab = (t: Tab) => {
        setTab(t);
        setError("");
        setSignupSuccess(false);
        setResetSuccess(false);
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
                        className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-light transition-all cursor-pointer z-10"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}

                {/* Header */}
                <div className="text-center pt-12 pb-8 px-10">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <Sparkles className="w-6 h-6 text-gold" />
                        <h1 className="font-display text-4xl font-bold text-gold-gradient">SanatanGPT</h1>
                        <Sparkles className="w-6 h-6 text-gold" />
                    </div>
                    <p className="text-text-muted text-sm font-medium tracking-wide">Ancient Wisdom for Modern Chaos</p>
                </div>

                {/* Tab Switcher */}
                {tab !== "forgot_password" && (
                    <div className="flex mx-10 mb-8 bg-surface rounded-xl p-1.5 border border-white/[0.02]">
                        {(["login", "signup"] as Tab[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => switchTab(t)}
                                className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${tab === t
                                    ? "bg-gold/15 text-gold border border-gold/20 shadow-sm"
                                    : "text-text-muted/70 hover:text-text hover:bg-white/[0.02]"
                                    }`}
                            >
                                {t === "login" ? "Sign In" : "Sign Up"}
                            </button>
                        ))}
                    </div>
                )}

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
                ) : resetSuccess ? (
                    <motion.div
                        className="px-8 pb-10 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-gold" />
                        </div>
                        <h3 className="text-lg font-semibold text-text mb-2">Check your email</h3>
                        <p className="text-text-muted text-sm px-4">
                            We&apos;ve sent a password reset link to <strong className="text-text">{email}</strong>.
                        </p>
                        <button
                            onClick={() => switchTab("login")}
                            className="mt-8 px-6 py-2.5 rounded-full bg-surface border border-white/[0.1] text-text text-sm font-medium hover:bg-surface-light transition-all cursor-pointer"
                        >
                            Back to Sign In
                        </button>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="px-10 pb-10 space-y-5">
                        <AnimatePresence mode="wait">
                            {tab === "signup" && (
                                <motion.div
                                    key="name"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <label className="block text-sm font-display text-gold/80 mb-2">Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/40" />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Your name"
                                            className="w-full bg-surface border border-white/20 rounded-xl pl-11 pr-4 py-3.5
                                 text-text text-sm placeholder:text-text-muted/50
                                 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/30
                                 transition-all duration-300"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div>
                            <label className="block text-sm font-display text-gold/80 mb-2">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/40" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                    className="w-full bg-surface border border-white/20 rounded-xl pl-11 pr-4 py-3.5
                             text-text text-sm placeholder:text-text-muted/50
                             focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/30
                             transition-all duration-300"
                                />
                            </div>
                        </div>

                        {tab !== "forgot_password" && (
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-display text-gold/80">Password</label>
                                    {tab === "login" && (
                                        <button
                                            type="button"
                                            onClick={() => switchTab("forgot_password")}
                                            className="text-xs text-gold/70 hover:text-gold hover:underline transition-all cursor-pointer"
                                        >
                                            Forgot password?
                                        </button>
                                    )}
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted/40" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        minLength={6}
                                        className="w-full bg-surface border border-white/20 rounded-xl pl-11 pr-4 py-3.5
                                 text-text text-sm placeholder:text-text-muted/50
                                 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/30
                                 transition-all duration-300"
                                    />
                                </div>
                            </div>
                        )}

                        {error && (
                            <motion.p
                                className="text-red-400 text-xs text-center bg-red-400/5 border border-red-400/10 rounded-lg py-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                {error}
                            </motion.p>
                        )}

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-xl font-bold text-sm
                             bg-gradient-to-r from-gold/80 to-gold text-black
                             hover:from-gold hover:to-gold-light shadow-lg shadow-gold/20
                             disabled:opacity-50 disabled:cursor-not-allowed
                             transition-all duration-300 cursor-pointer
                             flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : tab === "login" ? (
                                    "Sign In"
                                ) : tab === "signup" ? (
                                    "Create Account"
                                ) : (
                                    "Send Reset Link"
                                )}
                            </button>

                            {tab === "forgot_password" && (
                                <button
                                    type="button"
                                    onClick={() => switchTab("login")}
                                    className="w-full mt-4 text-sm text-text-muted hover:text-text transition-colors cursor-pointer"
                                >
                                    Back to Sign In
                                </button>
                            )}
                        </div>
                    </form>
                )}
            </motion.div>
        </div>
    );
}
