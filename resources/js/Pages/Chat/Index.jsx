import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, Sparkles, RefreshCw, AlertTriangle } from 'lucide-react';
import axios from 'axios';

export default function ChatIndex({ auth }) {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hello! I'm your AI wellness companion. How are you feeling today? I'm here to listen and support you." }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await axios.post(route('chat.message'), {
                messages: [...messages, userMessage]
            });

            setMessages(prev => [...prev, { role: 'assistant', content: response.data.message }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting to my brain right now. Can we try again in a moment?" }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">AI Companion</h2>}
        >
            <Head title="AI Support" />

            <div className="py-12 bg-[#0f172a] min-h-[calc(100vh-65px)] flex flex-col">
                <div className="max-w-4xl mx-auto w-full sm:px-6 lg:px-8 flex-1 flex flex-col h-full">
                    
                    {/* Chat Container */}
                    <div className="glass flex-1 flex flex-col overflow-hidden h-[70vh]">
                        {/* Header */}
                        <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-500/20 rounded-xl">
                                    <Sparkles size={20} className="text-indigo-400" />
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm">Grok Wellness Assistant</div>
                                    <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                        Online & Ready to Listen
                                    </div>
                                </div>
                            </div>
                            <button 
                                onClick={() => setMessages([{ role: 'assistant', content: "Hello! How are you feeling today?" }])}
                                className="text-slate-500 hover:text-white transition-colors"
                            >
                                <RefreshCw size={16} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                            <AnimatePresence>
                                {messages.map((msg, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                            <div className={`p-2 rounded-xl h-fit ${msg.role === 'user' ? 'bg-indigo-500' : 'bg-slate-800 border border-slate-700'}`}>
                                                {msg.role === 'user' ? <User size={18} className="text-white" /> : <Bot size={18} className="text-indigo-400" />}
                                            </div>
                                            <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                                                msg.role === 'user' 
                                                ? 'bg-indigo-600 text-white rounded-tr-none' 
                                                : 'bg-slate-800/50 text-slate-200 border border-slate-700/50 rounded-tl-none'
                                            }`}>
                                                {msg.content}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {loading && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                                    <div className="flex gap-3 max-w-[80%]">
                                        <div className="p-2 rounded-xl bg-slate-800 border border-slate-700">
                                            <Bot size={18} className="text-indigo-400" />
                                        </div>
                                        <div className="bg-slate-800/50 p-4 rounded-2xl rounded-tl-none border border-slate-700/50 flex gap-1">
                                            <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                                            <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                                            <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-slate-800/30 border-t border-slate-700/50">
                            <form onSubmit={handleSend} className="relative">
                                <input 
                                    type="text" 
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    placeholder="Type your message..."
                                    className="w-full bg-slate-900/50 border-slate-700 rounded-2xl py-4 pl-6 pr-14 text-white focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                    disabled={loading}
                                />
                                <button 
                                    type="submit"
                                    disabled={!input.trim() || loading}
                                    className="absolute right-2 top-2 p-3 bg-indigo-500 rounded-xl text-white hover:bg-indigo-600 disabled:opacity-50 transition-all"
                                >
                                    <Send size={20} />
                                </button>
                            </form>
                            <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-slate-500">
                                <AlertTriangle size={10} className="text-amber-500/50" />
                                This AI companion is for support only. For medical emergencies, please call emergency services.
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
