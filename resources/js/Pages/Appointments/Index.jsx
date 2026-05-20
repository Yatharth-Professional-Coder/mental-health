import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, XCircle, ChevronRight, AlertCircle, MapPin } from 'lucide-react';

export default function Index({ auth, appointments }) {
    const { delete: destroy } = useForm();

    const handleCancel = (id) => {
        if (confirm('Are you sure you want to cancel this appointment?')) {
            destroy(route('appointments.destroy', id));
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20';
            case 'pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/20';
            case 'cancelled': return 'bg-rose-500/20 text-rose-400 border-rose-500/20';
            default: return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">My Appointments</h2>}
        >
            <Head title="My Appointments" />

            <div className="py-12 bg-[#0f172a] min-h-[calc(100vh-65px)]">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-black text-white">Your Schedule</h1>
                            <p className="text-slate-400">Manage your upcoming and past therapeutic sessions.</p>
                        </div>
                        <Link
                            href={route('therapists.index')}
                            className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold transition-all premium-shadow flex items-center gap-2"
                        >
                            Book New Session
                        </Link>
                    </div>

                    <div className="space-y-6">
                        {appointments.map((appointment, index) => (
                            <motion.div
                                key={appointment.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass p-6 flex flex-col md:flex-row items-center gap-6 border border-slate-800 hover:border-slate-700 transition-colors"
                            >
                                <div className="relative shrink-0">
                                    <img 
                                        src={appointment.therapist.image_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(appointment.therapist.name)}&background=6366f1&color=fff`} 
                                        alt={appointment.therapist.name}
                                        className="w-20 h-20 rounded-2xl object-cover"
                                    />
                                    <div className="absolute -top-2 -right-2 p-1 bg-[#0f172a] rounded-lg">
                                        <div className={`w-3 h-3 rounded-full ${appointment.status === 'confirmed' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></div>
                                    </div>
                                </div>

                                <div className="flex-1 space-y-2 text-center md:text-left">
                                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                                        <h3 className="text-xl font-bold text-white">{appointment.therapist.name}</h3>
                                        <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(appointment.status)}`}>
                                            {appointment.status}
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-400">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} className="text-indigo-400" />
                                            {new Date(appointment.scheduled_at).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} className="text-emerald-400" />
                                            {new Date(appointment.scheduled_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        <div className="flex items-center gap-1 text-indigo-400 font-bold">
                                            <Video size={14} />
                                            Online Session
                                        </div>
                                    </div>
                                    {appointment.notes && (
                                        <p className="text-xs text-slate-500 italic mt-2 line-clamp-1">
                                            Notes: "{appointment.notes}"
                                        </p>
                                    )}
                                </div>

                                <div className="flex gap-3 w-full md:w-auto">
                                    <button
                                        disabled={appointment.status === 'confirmed'}
                                        className="flex-1 md:flex-none px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                                    >
                                        Reschedule
                                    </button>
                                    {appointment.status !== 'cancelled' && (
                                        <button
                                            onClick={() => handleCancel(appointment.id)}
                                            className="flex-1 md:flex-none px-6 py-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/20 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                                        >
                                            <XCircle size={18} /> Cancel
                                        </button>
                                    )}
                                    <Link
                                        href="#"
                                        className="flex-1 md:flex-none px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-bold text-sm transition-all premium-shadow flex items-center justify-center gap-2"
                                    >
                                        Join Meeting <ChevronRight size={18} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}

                        {appointments.length === 0 && (
                            <div className="text-center py-24 glass">
                                <Calendar size={64} className="mx-auto text-slate-700 mb-6" />
                                <h3 className="text-2xl font-bold text-white">No sessions scheduled</h3>
                                <p className="text-slate-500 max-w-sm mx-auto mt-2">
                                    You haven't booked any sessions yet. Connect with our specialists to start your journey.
                                </p>
                                <Link
                                    href={route('therapists.index')}
                                    className="mt-8 inline-block bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold transition-all premium-shadow"
                                >
                                    Browse Therapists
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Policy Note */}
                    <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-3xl flex gap-4">
                        <AlertCircle className="text-amber-500 shrink-0" />
                        <div>
                            <h4 className="text-amber-400 font-bold text-sm">Cancellation Policy</h4>
                            <p className="text-slate-500 text-xs mt-1">
                                Appointments can be cancelled or rescheduled up to 24 hours before the start time for a full refund. Cancellations within 24 hours may incur a 50% service fee.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
