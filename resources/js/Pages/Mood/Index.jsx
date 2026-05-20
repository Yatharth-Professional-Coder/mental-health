import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Smile, Frown, Meh, Angry, Wind, Zap, Calendar, Plus, BarChart2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const moods = [
    { label: 'Happy', icon: Smile, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
    { label: 'Anxious', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/20' },
    { label: 'Neutral', icon: Meh, color: 'text-slate-400', bg: 'bg-slate-500/20' },
    { label: 'Sad', icon: Frown, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { label: 'Angry', icon: Angry, color: 'text-rose-400', bg: 'bg-rose-500/20' },
    { label: 'Calm', icon: Wind, color: 'text-indigo-400', bg: 'bg-indigo-500/20' },
];

export default function MoodIndex({ auth, moodLogs }) {
    const { data, setData, post, processing, reset } = useForm({
        mood: '',
        intensity: 5,
        note: '',
    });

    const chartData = moodLogs.slice().reverse().map(log => ({
        date: new Date(log.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        intensity: log.intensity,
        mood: log.mood
    }));

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('mood.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">Mood Journal</h2>}
        >
            <Head title="Mood Tracker" />

            <div className="py-12 bg-[#0f172a] min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Log New Mood */}
                        <div className="lg:col-span-1 glass p-6 space-y-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Plus className="text-indigo-400" /> How are you feeling?
                            </h3>
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-3 gap-3">
                                    {moods.map((m) => {
                                        const Icon = m.icon;
                                        const isSelected = data.mood === m.label;
                                        return (
                                            <button
                                                key={m.label}
                                                type="button"
                                                onClick={() => setData('mood', m.label)}
                                                className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${
                                                    isSelected 
                                                    ? `${m.bg} border-indigo-500 scale-105` 
                                                    : 'bg-slate-800/30 border-slate-700 hover:border-slate-500'
                                                }`}
                                            >
                                                <Icon className={m.color} size={24} />
                                                <span className="text-[10px] mt-2 text-slate-300 font-medium">{m.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm text-slate-400 flex justify-between">
                                        Intensity <span>{data.intensity}/10</span>
                                    </label>
                                    <input 
                                        type="range" 
                                        min="1" 
                                        max="10" 
                                        value={data.intensity}
                                        onChange={e => setData('intensity', e.target.value)}
                                        className="w-full accent-indigo-500"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm text-slate-400">Notes (Optional)</label>
                                    <textarea
                                        value={data.note}
                                        onChange={e => setData('note', e.target.value)}
                                        className="w-full bg-slate-800/50 border-slate-700 rounded-xl text-slate-200 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="What's on your mind?"
                                        rows="3"
                                    ></textarea>
                                </div>

                                <button
                                    disabled={!data.mood || processing}
                                    className="w-full premium-gradient py-3 rounded-xl text-white font-bold premium-shadow disabled:opacity-50 transition-all hover:scale-[1.02]"
                                >
                                    Log Emotion
                                </button>
                            </form>
                        </div>

                        {/* Mood Trends */}
                        <div className="lg:col-span-2 glass p-6 space-y-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <BarChart2 className="text-indigo-400" /> Emotional Trends
                            </h3>
                            
                            <div className="h-[300px] w-full">
                                {chartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={chartData}>
                                            <defs>
                                                <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 10]} />
                                            <Tooltip 
                                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                                                itemStyle={{ fontSize: '12px' }}
                                            />
                                            <Area 
                                                type="monotone" 
                                                dataKey="intensity" 
                                                stroke="#6366f1" 
                                                strokeWidth={3} 
                                                fillOpacity={1} 
                                                fill="url(#colorIntensity)" 
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-slate-500 italic">
                                        Log your mood to see trends...
                                    </div>
                                )}
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-white font-semibold">Recent History</h4>
                                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {moodLogs.map((log) => {
                                        const moodObj = moods.find(m => m.label === log.mood) || moods[2];
                                        const Icon = moodObj.icon;
                                        return (
                                            <div key={log.id} className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-2xl">
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-2 rounded-lg ${moodObj.bg}`}>
                                                        <Icon size={20} className={moodObj.color} />
                                                    </div>
                                                    <div>
                                                        <div className="text-white font-medium">{log.mood}</div>
                                                        <div className="text-xs text-slate-500 flex items-center gap-1">
                                                            <Calendar size={12} />
                                                            {new Date(log.created_at).toLocaleDateString()}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-indigo-400 font-bold">{log.intensity}/10</div>
                                                    <div className="text-xs text-slate-500">Intensity</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
