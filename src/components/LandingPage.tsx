"use client";

import { motion } from "framer-motion";
import {
    ScrollText,
    Zap,
    ShieldCheck,
    ChevronRight,
    ArrowRight,
    BookOpen,
    Heart,
    Sparkles
} from "lucide-react";

interface LandingPageProps {
    onStartChat: () => void;
}

export default function LandingPage({ onStartChat }: LandingPageProps) {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: "easeOut" as const }
    };

    const features = [
        {
            icon: <ScrollText className="w-6 h-6" />,
            title: "Ancient Scripture Integration",
            description: "Wisdom derived directly from the Bhagavad Gita, Upanishads, and Vedas, applied to modern contexts."
        },
        {
            icon: <Heart className="w-6 h-6" />,
            title: "Compassionate Guidance",
            description: "An AI that understands human emotion and provides peaceful, non-judgmental spiritual support."
        },
        {
            icon: <ShieldCheck className="w-6 h-6" />,
            title: "Private & Secure",
            description: "Your spiritual journey is personal. Conversations are encrypted and stored only for your access."
        }
    ];

    const stats = [
        { value: "100+", label: "Scriptural Sources" },
        { value: "20+", label: "Modern Life Themes" },
        { value: "∞", label: "Inner Peace Potential" }
    ];

    return (
        <div className="min-h-screen bg-background text-text selection:bg-gold/20 scroll-smooth overflow-y-auto w-full">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/[0.05] px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="font-display text-xl font-bold text-gold-gradient">SanatanGPT</span>
                    </div>
                    <button
                        onClick={onStartChat}
                        className="px-6 py-2.5 rounded-full bg-gold/10 border border-gold/40 text-gold text-sm font-medium hover:bg-gold/20 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all cursor-pointer"
                    >
                        Sign In
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-40 pb-24 px-6 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-gold/[0.03] blur-[120px] -z-10" />

                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="inline-block px-5 py-2 rounded-full bg-gold/5 border border-gold/10 text-gold/90 text-xs font-bold tracking-widest uppercase mb-8 shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                            Ancient Wisdom · Modern Soul
                        </span>
                        <h1 className="font-display text-5xl md:text-7xl font-bold mb-8 text-gold-gradient leading-tight">
                            Vedic Wisdom for <br /> the Modern Chaos
                        </h1>
                        <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
                            Navigate life's complexities with a compassionate AI guide rooted in the eternal truths of Sanatan Dharma. Find clarity, peace, and purpose.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                onClick={onStartChat}
                                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-gold/80 to-gold text-black font-semibold text-lg hover:from-gold hover:to-gold-light transition-all shadow-xl shadow-gold/10 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                Start Your Journey <ArrowRight className="w-5 h-5" />
                            </button>
                            <a
                                href="#features"
                                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-surface border border-white/[0.15] text-text font-medium text-lg hover:bg-surface-light hover:border-gold/30 transition-all flex items-center justify-center gap-2"
                            >
                                Learn More
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 px-6 bg-[#0C0C0C]">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        className="text-center mb-20"
                        {...fadeIn}
                    >
                        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">How It Helps You</h2>
                        <p className="text-text-muted max-w-xl mx-auto">
                            SanatanGPT bridges the gap between millennial struggles and millenarian truths.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                className="p-8 rounded-3xl bg-surface border border-white/[0.05] hover:border-gold/20 transition-all group"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1, duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-4 text-text group-hover:text-gold transition-colors">{feature.title}</h3>
                                <p className="text-text-muted leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div className="flex justify-center" {...fadeIn}>
                        <button
                            onClick={onStartChat}
                            className="px-8 py-4 rounded-2xl bg-gold/10 border border-gold/20 text-gold font-semibold hover:bg-gold/20 transition-all cursor-pointer flex items-center gap-2"
                        >
                            Start Chatting Now <ChevronRight className="w-4 h-4" />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Statistics */}
            <section className="py-20 border-y border-white/[0.05]">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    {stats.map((stat, i) => (
                        <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }}>
                            <div className="text-4xl font-bold text-gold mb-2">{stat.value}</div>
                            <div className="text-xs uppercase tracking-widest text-text-muted font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Product Value Section */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-gold/[0.02] blur-[120px] -z-10" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div {...fadeIn}>
                        <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
                            Timeless Solutions <br /> For <span className="text-gold">Modern Chaos</span>
                        </h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="mt-1 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                    <div className="w-2 h-2 rounded-full bg-gold" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">Bhagavad Gita Wisdom</h4>
                                    <p className="text-text-muted text-sm leading-relaxed">Find your duty (Dharma) in times of conflict and confusion through the eternal dialogue between Krishna and Arjuna.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                    <div className="w-2 h-2 rounded-full bg-gold" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">Vedantic Perspective</h4>
                                    <p className="text-text-muted text-sm leading-relaxed">Understand the true nature of the self (Atman) to overcome anxiety and find lasting inner stability.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                    <div className="w-2 h-2 rounded-full bg-gold" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">Chanakya's Strategy</h4>
                                    <p className="text-text-muted text-sm leading-relaxed">Apply practical ethics (Niti) to your career and relationships for a balanced, ethical, and successful life.</p>
                                </div>
                            </div>
                        </div>

                        <motion.div className="mt-10" {...fadeIn}>
                            <button
                                onClick={onStartChat}
                                className="px-6 py-3 rounded-xl bg-gold text-black font-bold text-sm hover:bg-gold-light transition-all cursor-pointer shadow-lg shadow-gold/10"
                            >
                                Get Started
                            </button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="aspect-square rounded-[2rem] bg-surface border border-white/[0.05] p-2 overflow-hidden shadow-2xl">
                            <div className="h-full w-full rounded-[1.5rem] bg-gradient-to-br from-gold/5 via-transparent to-gold/5 flex flex-col items-center justify-center p-8 text-center">
                                <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-8 animate-breathe">
                                    <Sparkles className="w-10 h-10" />
                                </div>
                                <blockquote className="font-serif text-2xl italic text-gold/80 mb-6 leading-relaxed">
                                    "When doubts haunt me, when disappointments stare me in the face... I turn to the Bhagavad Gita."
                                </blockquote>
                                <cite className="text-text-muted text-sm font-medium tracking-widest uppercase">— Mahatma Gandhi</cite>
                            </div>
                        </div>
                        {/* Decorative cards */}
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/10 blur-3xl -z-10" />
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/10 blur-3xl -z-10" />
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
                <motion.div
                    className="max-w-4xl mx-auto rounded-[3rem] bg-gradient-to-br from-gold/10 to-transparent border border-gold/20 p-12 text-center"
                    {...fadeIn}
                >
                    <h2 className="font-display text-4xl font-bold mb-6">Reconnect With Your Essence</h2>
                    <p className="text-text-muted mb-10 text-lg max-w-xl mx-auto leading-relaxed">
                        The answers you seek have been here for thousands of years. Start your conversation today.
                    </p>
                    <button
                        onClick={onStartChat}
                        className="px-10 py-5 rounded-2xl bg-gold text-black font-bold text-lg hover:bg-gold-light transition-all shadow-2xl shadow-gold/20 cursor-pointer"
                    >
                        Begin The Journey
                    </button>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-white/[0.05] px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <span className="font-display text-xl font-bold text-gold-gradient">SanatanGPT</span>
                    </div>
                    <div className="text-text-muted text-sm">
                        © 2024 SanatanGPT. Ancient wisdom for the modern era.
                    </div>
                    <div className="flex gap-6 text-sm text-text-muted">
                        <a href="#" className="hover:text-gold transition-colors">Dharma</a>
                        <a href="#" className="hover:text-gold transition-colors">Ethics</a>
                        <a href="#" className="hover:text-gold transition-colors">Private</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
