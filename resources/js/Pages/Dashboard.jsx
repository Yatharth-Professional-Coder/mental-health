import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Plus, TrendingUp, AlertCircle, CheckCircle2, Calendar, Brain, Heart, PenTool } from 'lucide-react';

export default function Dashboard({ auth, assessments = [], moodLogs = [], recentJournal = null }) {
    const chartData = assessments.slice().reverse().map(a => ({
        date: new Date(a.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        energy: a.energy_level,
        sleep: a.sleep_quality,
        stress: a.stress_level,
    }));

    const moodChartData = moodLogs.slice().reverse().map(m => ({
        date: new Date(m.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        intensity: m.intensity,
    }));

    const latest = assessments[0] || null;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">Wellness Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12 bg-[#0f172a] min-h-[calc(100vh-65px)]">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Header Action */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Welcome back, {auth.user.name}</h1>
                            <p className="text-slate-400">Your mental and physical wellness overview.</p>
                        </div>
                        <div className="flex gap-4">
                            <Link
                                href={route('journal.index')}
                                className="bg-slate-800/50 text-white px-6 py-3 rounded-xl font-bold border border-slate-700 flex items-center gap-2 hover:bg-slate-800 transition-colors"
                            >
                                <PenTool size={20} /> Journal
                            </Link>
                            <Link
                                href={route('assessment.create')}
                                className="premium-gradient px-6 py-3 rounded-xl text-white font-bold premium-shadow flex items-center gap-2 hover:scale-105 transition-transform"
                            >
                                <Plus size={20} /> New Assessment
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Latest State Card */}
                        <div className="lg:col-span-1 glass p-6 space-y-6">
                            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                <Activity className="text-indigo-400" /> Current Vitals
                            </h3>
                            
                            {latest ? (
                                <div className="space-y-6">
                                    <div className="text-center p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
                                        <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                                            latest.health_state === 'Energetic' ? 'bg-emerald-500/20 text-emerald-400' :
                                            latest.health_state === 'Exhausted' ? 'bg-rose-500/20 text-rose-400' :
                                            'bg-indigo-500/20 text-indigo-400'
                                        }`}>
                                            {latest.health_state}
                                        </span>
                                        <div className="text-5xl font-black text-white mt-4">{latest.calculated_score}%</div>
                                        <p className="text-slate-400 text-sm mt-2">Overall Vitality</p>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-white font-medium flex items-center gap-2 text-sm">
                                            <AlertCircle size={16} className="text-indigo-400" /> Guidance
                                        </h4>
                                        <p className="text-slate-400 text-xs leading-relaxed italic">
                                            "{latest.guidance_content}"
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-slate-500">
                                    <Activity size={48} className="mx-auto mb-4 opacity-20" />
                                    <p>No vitals tracked yet.</p>
                                </div>
                            )}
                        </div>

                        {/* Charts Card */}
                        <div className="lg:col-span-2 glass p-6">
                            <h3 className="text-lg font-semibold text-white mb-8 flex items-center gap-2">
                                <TrendingUp className="text-indigo-400" /> Health Trends
                            </h3>
                            <div className="h-[250px] w-full">
                                {chartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={chartData}>
                                            <defs>
                                                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                                </linearGradient>
                                                <linearGradient id="colorSleep" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                                            <Tooltip 
                                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                                                itemStyle={{ fontSize: '10px' }}
                                            />
                                            <Area type="monotone" dataKey="energy" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorEnergy)" />
                                            <Area type="monotone" dataKey="sleep" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSleep)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-slate-500 italic">
                                        Data will appear here...
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Journal Card */}
                        <div className="lg:col-span-1 glass p-6 space-y-6">
                            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                <Brain className="text-indigo-400" /> Recent Reflection
                            </h3>
                            
                            {recentJournal ? (
                                <div className="space-y-4">
                                    <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 relative">
                                        <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[8px] font-bold border ${
                                            recentJournal.sentiment_label === 'Positive' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' :
                                            recentJournal.sentiment_label === 'Negative' ? 'text-rose-400 border-rose-500/20 bg-rose-500/10' :
                                            'text-slate-400 border-slate-500/20 bg-slate-500/10'
                                        }`}>
                                            {recentJournal.sentiment_label}
                                        </div>
                                        <p className="text-slate-300 text-xs line-clamp-4 italic">
                                            "{recentJournal.content}"
                                        </p>
                                        <div className="text-[10px] text-slate-500 mt-4 flex items-center gap-1">
                                            <Calendar size={10} />
                                            {new Date(recentJournal.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <Link href={route('journal.index')} className="text-indigo-400 text-xs font-semibold hover:underline flex items-center gap-1">
                                        View all entries <Plus size={12} />
                                    </Link>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-slate-500">
                                    <Brain size={48} className="mx-auto mb-4 opacity-20" />
                                    <p className="text-xs">No entries yet.</p>
                                    <Link href={route('journal.index')} className="text-indigo-400 text-xs mt-2 block hover:underline">Start journaling</Link>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Mood Trends */}
                        <div className="glass p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                    <Heart className="text-rose-400" /> Mood Stability
                                </h3>
                                <Link href={route('mood.index')} className="text-indigo-400 text-xs font-semibold hover:underline">
                                    Log Mood
                                </Link>
                            </div>
                            <div className="h-[200px] w-full">
                                {moodChartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={moodChartData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} domain={[0, 10]} />
                                            <Tooltip 
                                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                                                itemStyle={{ fontSize: '10px' }}
                                            />
                                            <Line type="monotone" dataKey="intensity" stroke="#f43f5e" strokeWidth={3} dot={{ fill: '#f43f5e', r: 4 }} activeDot={{ r: 6 }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-slate-500 italic text-xs">
                                        Mood data will appear here...
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* History Table */}
                        <div className="glass overflow-hidden">
                            <div className="p-6 border-b border-slate-700/50">
                                <h3 className="text-lg font-semibold text-white">Assessment History</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs text-slate-400">
                                    <thead className="bg-slate-800/30 text-slate-300 uppercase font-bold text-[10px]">
                                        <tr>
                                            <th className="px-6 py-4">Date</th>
                                            <th className="px-6 py-4">State</th>
                                            <th className="px-6 py-4">Score</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-700/50">
                                        {assessments.slice(0, 5).map((a) => (
                                            <tr key={a.id} className="hover:bg-slate-800/30 transition-colors">
                                                <td className="px-6 py-4 flex items-center gap-2">
                                                    <Calendar size={12} className="text-slate-500" />
                                                    {new Date(a.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                                        a.health_state === 'Energetic' ? 'text-emerald-400' :
                                                        a.health_state === 'Exhausted' ? 'text-rose-400' :
                                                        'text-indigo-400'
                                                    }`}>
                                                        {a.health_state}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-white">{a.calculated_score}%</td>
                                            </tr>
                                        ))}
                                        {assessments.length === 0 && (
                                            <tr>
                                                <td colSpan="3" className="px-6 py-8 text-center text-slate-600 italic">No history found.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
