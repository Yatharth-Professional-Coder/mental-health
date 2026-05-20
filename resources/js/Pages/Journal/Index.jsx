import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, PenTool, Search, Calendar, Heart, Brain, Share2, MoreVertical } from 'lucide-react';

export default function JournalIndex({ auth, entries }) {
    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('journal.store'), {
            onSuccess: () => reset(),
        });
    };

    const getSentimentColor = (label) => {
        switch (label?.toLowerCase()) {
            case 'positive': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
            case 'negative': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
            default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">Private Journal</h2>}
        >
            <Head title="Journal" />

            <div className="py-12 bg-[#0f172a] min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Sidebar / Stats */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="glass p-6">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Brain className="text-indigo-400" /> Journal Insights
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50">
                                        <div className="text-2xl font-bold text-white">{entries.length}</div>
                                        <div className="text-xs text-slate-500">Total Entries</div>
                                    </div>
                                    <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50">
                                        <div className="text-2xl font-bold text-emerald-400">
                                            {entries.filter(e => e.sentiment_label === 'Positive').length}
                                        </div>
                                        <div className="text-xs text-slate-500">Positive Days</div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass p-6">
                                <h3 className="text-lg font-bold text-white mb-4">Search Entries</h3>
                                <div className="relative">
                                    <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="Search memories..." 
                                        className="w-full bg-slate-800/50 border-slate-700 rounded-xl pl-10 text-slate-200 focus:ring-indigo-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Main Feed */}
                        <div className="lg:col-span-8 space-y-8">
                            {/* New Entry Form */}
                            <div className="glass p-6">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-400 mb-2">
                                        <PenTool size={18} />
                                        <span className="font-semibold">Write your thoughts...</span>
                                    </div>
                                    <textarea
                                        value={data.content}
                                        onChange={e => setData('content', e.target.value)}
                                        className="w-full bg-slate-800/30 border-slate-700 rounded-2xl text-slate-200 focus:ring-indigo-500 p-4 min-h-[150px] transition-all focus:bg-slate-800/50"
                                        placeholder="Dear Diary, today I felt..."
                                    ></textarea>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-slate-500 italic">
                                            AI will analyze your sentiment automatically.
                                        </span>
                                        <button
                                            disabled={processing || data.content.length < 10}
                                            className="px-8 py-2.5 premium-gradient rounded-xl text-white font-bold premium-shadow disabled:opacity-50 transition-transform hover:scale-105"
                                        >
                                            Save Entry
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Entries List */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-white px-2">Recent Reflections</h3>
                                <AnimatePresence>
                                    {entries.map((entry, index) => (
                                        <motion.div
                                            key={entry.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="glass p-6 group relative"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-indigo-500/10 rounded-lg">
                                                        <Calendar size={18} className="text-indigo-400" />
                                                    </div>
                                                    <div>
                                                        <div className="text-slate-400 text-xs font-medium">
                                                            {new Date(entry.created_at).toLocaleDateString('en-US', { 
                                                                weekday: 'long', 
                                                                year: 'numeric', 
                                                                month: 'long', 
                                                                day: 'numeric' 
                                                            })}
                                                        </div>
                                                        <div className="text-slate-500 text-[10px]">
                                                            {new Date(entry.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getSentimentColor(entry.sentiment_label)}`}>
                                                    {entry.sentiment_label}
                                                </div>
                                            </div>
                                            
                                            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                                                {entry.content}
                                            </p>

                                            <div className="mt-6 pt-4 border-t border-slate-700/50 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="text-slate-500 hover:text-indigo-400 flex items-center gap-1 text-xs">
                                                    <Heart size={14} /> Love
                                                </button>
                                                <button className="text-slate-500 hover:text-indigo-400 flex items-center gap-1 text-xs">
                                                    <Share2 size={14} /> Export
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                
                                {entries.length === 0 && (
                                    <div className="text-center py-20 glass">
                                        <Book size={48} className="mx-auto mb-4 text-slate-600 opacity-20" />
                                        <p className="text-slate-500">Your journal is empty. Start your first entry!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
