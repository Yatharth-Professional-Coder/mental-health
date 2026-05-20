import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Shield, Heart, ArrowRight, Activity, Zap } from 'lucide-react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="VitalCheck AI - Mental Wellness Platform" />
            <div className="bg-[#0f172a] text-slate-200 min-h-screen overflow-x-hidden selection:bg-indigo-500 selection:text-white">
                
                {/* Background Blobs */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
                    <div className="absolute -bottom-[10%] left-[20%] w-[35%] h-[35%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
                </div>

                {/* Navigation */}
                <nav className="relative z-50 max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-500 rounded-xl premium-shadow">
                            <Brain className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            VitalCheck AI
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95 premium-shadow"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href={route('login')} className="text-slate-400 hover:text-white transition-colors font-medium">
                                    Sign In
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95 premium-shadow"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Hero Section */}
                <header className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-sm font-bold mb-8"
                    >
                        <Sparkles size={16} />
                        Next-Gen AI Mental Health Support
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-[1.1]"
                    >
                        Your Mental Wellness,<br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient">
                            Powered by Intelligence.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-slate-400 text-xl max-w-2xl mb-12 leading-relaxed"
                    >
                        Personalized AI-driven health tracking, sentiment-aware journaling, and instant emotional support—all in one secure, premium platform.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            href={route('register')}
                            className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-bold text-lg transition-all hover:scale-105 active:scale-95 premium-shadow flex items-center gap-2"
                        >
                            Start Free Trial <ArrowRight size={20} />
                        </Link>
                        <Link
                            href="#features"
                            className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700/50 rounded-2xl font-bold text-lg transition-all"
                        >
                            Explore Features
                        </Link>
                    </motion.div>
                </header>

                {/* Feature Grid */}
                <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-32 border-t border-slate-800/50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-3xl border border-slate-700/50"
                        >
                            <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6">
                                <Zap className="text-indigo-400" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Groq-Fast AI</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Experience lightning-fast emotional support with our Groq-powered wellness assistant. Instant responses, zero lag.
                            </p>
                        </motion.div>

                        {/* Feature 2 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-3xl border border-slate-700/50"
                        >
                            <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6">
                                <Activity className="text-emerald-400" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Mood Tracking</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Visualize your emotional journey with deep intensity mapping and longitudinal stability analysis charts.
                            </p>
                        </motion.div>

                        {/* Feature 3 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-3xl border border-slate-700/50"
                        >
                            <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6">
                                <Shield className="text-purple-400" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Private Reflections</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Encrypted journaling with AI-powered sentiment extraction to help you understand your patterns over time.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-slate-800/50 flex flex-col md:row-reverse md:justify-between items-center gap-6">
                    <div className="flex items-center gap-6 text-sm text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Contact Support</a>
                    </div>
                    <div className="text-slate-500 text-sm">
                        &copy; 2026 VitalCheck AI. Empowering mental wellness through intelligence.
                    </div>
                </footer>
            </div>
        </>
    );
}
