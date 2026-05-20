import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Star, Clock, Award, ArrowRight, Search, Filter } from 'lucide-react';

export default function Index({ auth, therapists }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">Find a Therapist</h2>}
        >
            <Head title="Find a Therapist" />

            <div className="py-12 bg-[#0f172a] min-h-[calc(100vh-65px)]">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tight">Professional Support</h1>
                            <p className="text-slate-400 mt-2">Connect with world-class specialists tailored to your needs.</p>
                        </div>
                        
                        <div className="flex w-full md:w-auto gap-4">
                            <div className="relative flex-1 md:w-64">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input 
                                    type="text" 
                                    placeholder="Search specialists..."
                                    className="w-full bg-slate-800/50 border-slate-700 text-white rounded-xl pl-12 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                            <button className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-400 hover:text-white transition-colors">
                                <Filter size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Therapist Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {therapists.map((therapist, index) => (
                            <motion.div
                                key={therapist.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="glass group overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all duration-300"
                            >
                                <div className="relative h-48">
                                    <img 
                                        src={therapist.image_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(therapist.name)}&background=6366f1&color=fff`} 
                                        alt={therapist.name}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
                                    <div className="absolute bottom-4 left-6">
                                        <span className="px-3 py-1 bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                                            {therapist.specialization}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                                                {therapist.name}
                                            </h3>
                                            <div className="flex items-center gap-1 mt-1">
                                                <Star className="text-amber-400 fill-amber-400" size={14} />
                                                <span className="text-sm font-bold text-slate-300">{therapist.rating}</span>
                                                <span className="text-xs text-slate-500 ml-1">(120+ reviews)</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-black text-white">${therapist.hourly_rate}</div>
                                            <div className="text-[10px] text-slate-500 uppercase font-bold">per session</div>
                                        </div>
                                    </div>

                                    <p className="text-sm text-slate-400 line-clamp-2 italic">
                                        "{therapist.bio}"
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-800/50">
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 bg-slate-800/50 rounded-lg">
                                                <Award size={16} className="text-indigo-400" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">{therapist.experience_years}+ Years</div>
                                                <div className="text-[10px] text-slate-500 uppercase">Experience</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 bg-slate-800/50 rounded-lg">
                                                <Clock size={16} className="text-emerald-400" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">Available</div>
                                                <div className="text-[10px] text-slate-500 uppercase">Next: Tomorrow</div>
                                            </div>
                                        </div>
                                    </div>

                                    <Link
                                        href={route('therapists.show', therapist.id)}
                                        className="w-full py-3 bg-slate-800 hover:bg-indigo-600 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group/btn"
                                    >
                                        View Profile 
                                        <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {therapists.length === 0 && (
                        <div className="text-center py-20 glass">
                            <Search size={48} className="mx-auto text-slate-700 mb-4" />
                            <h3 className="text-xl font-bold text-white">No therapists found</h3>
                            <p className="text-slate-500 mt-2">Try adjusting your filters or search terms.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
