import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Star, Clock, Award, Shield, CheckCircle2, Calendar as CalendarIcon, MessageSquare, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function Show({ auth, therapist }) {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    const { data, setData, post, processing, errors } = useForm({
        therapist_id: therapist.id,
        scheduled_at: '',
        notes: '',
    });

    const timeSlots = [
        '09:00 AM', '10:00 AM', '11:00 AM', 
        '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Combine date and time for scheduled_at
        if (selectedDate && selectedTime) {
            const [time, period] = selectedTime.split(' ');
            let [hours, minutes] = time.split(':');
            if (period === 'PM' && hours !== '12') hours = parseInt(hours) + 12;
            if (period === 'AM' && hours === '12') hours = '00';
            
            const dateTime = `${selectedDate} ${hours}:${minutes}:00`;
            data.scheduled_at = dateTime;
        }

        post(route('appointments.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">Therapist Profile</h2>}
        >
            <Head title={`${therapist.name} - Profile`} />

            <div className="py-12 bg-[#0f172a] min-h-[calc(100vh-65px)]">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    <button 
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 font-medium"
                    >
                        <ArrowLeft size={20} /> Back to Listings
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* Profile Info */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="glass p-8">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="relative">
                                        <img 
                                            src={therapist.image_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(therapist.name)}&background=6366f1&color=fff`} 
                                            alt={therapist.name}
                                            className="w-32 h-32 md:w-48 md:h-48 rounded-3xl object-cover premium-shadow border-4 border-slate-800"
                                        />
                                        <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-xl border-4 border-[#0f172a]">
                                            <Shield size={20} className="text-white" />
                                        </div>
                                    </div>

                                    <div className="flex-1 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h1 className="text-3xl font-black text-white">{therapist.name}</h1>
                                                <p className="text-indigo-400 font-bold uppercase tracking-widest text-xs mt-1">
                                                    {therapist.specialization}
                                                </p>
                                            </div>
                                            <div className="bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700">
                                                <span className="text-2xl font-black text-white">${therapist.hourly_rate}</span>
                                                <span className="text-xs text-slate-500 ml-1">/hr</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            <div className="flex items-center gap-1">
                                                <Star className="text-amber-400 fill-amber-400" size={18} />
                                                <span className="text-lg font-bold text-white">{therapist.rating}</span>
                                                <span className="text-sm text-slate-500">(124 Reviews)</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-400">
                                                <CheckCircle2 className="text-emerald-500" size={18} />
                                                <span className="text-sm font-medium">Verified Professional</span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                                            <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-700/30">
                                                <Award className="text-indigo-400 mb-2" size={20} />
                                                <div className="text-white font-bold">{therapist.experience_years} Years</div>
                                                <div className="text-[10px] text-slate-500 uppercase">Experience</div>
                                            </div>
                                            <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-700/30">
                                                <MessageSquare className="text-emerald-400 mb-2" size={20} />
                                                <div className="text-white font-bold">English, Spanish</div>
                                                <div className="text-[10px] text-slate-500 uppercase">Languages</div>
                                            </div>
                                            <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-700/30">
                                                <Clock className="text-rose-400 mb-2" size={20} />
                                                <div className="text-white font-bold">45 Min</div>
                                                <div className="text-[10px] text-slate-500 uppercase">Session Duration</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 space-y-6">
                                    <h3 className="text-xl font-bold text-white border-l-4 border-indigo-500 pl-4">About the Specialist</h3>
                                    <p className="text-slate-400 leading-relaxed text-lg italic">
                                        "{therapist.bio}"
                                    </p>
                                    <p className="text-slate-400 leading-relaxed">
                                        Dr. Mitchell's approach combines traditional therapeutic techniques with modern neuroscientific insights to provide a holistic healing experience. She believes in empowering clients with practical tools they can use in their daily lives to manage stress and build emotional resilience.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Booking Sidebar */}
                        <div className="space-y-8">
                            <div className="glass p-6 border border-indigo-500/30 premium-shadow sticky top-8">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <CalendarIcon className="text-indigo-400" /> Book a Session
                                </h3>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Date</label>
                                        <input 
                                            type="date" 
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                            onChange={(e) => setSelectedDate(e.target.value)}
                                            className="w-full bg-slate-800/50 border-slate-700 text-white rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Time Slot</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {timeSlots.map(time => (
                                                <button
                                                    key={time}
                                                    type="button"
                                                    onClick={() => setSelectedTime(time)}
                                                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                                                        selectedTime === time 
                                                            ? 'bg-indigo-500 text-white shadow-lg' 
                                                            : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-500'
                                                    }`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Session Notes (Optional)</label>
                                        <textarea 
                                            placeholder="Tell us what's on your mind..."
                                            value={data.notes}
                                            onChange={e => setData('notes', e.target.value)}
                                            className="w-full bg-slate-800/50 border-slate-700 text-white rounded-xl focus:ring-indigo-500 focus:border-indigo-500 h-24"
                                        ></textarea>
                                    </div>

                                    <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-slate-400">Consultation Fee</span>
                                            <span className="text-white font-bold">${therapist.hourly_rate}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-400">Service Fee</span>
                                            <span className="text-white font-bold">$0.00</span>
                                        </div>
                                        <div className="border-t border-indigo-500/20 my-3 pt-3 flex justify-between">
                                            <span className="text-white font-bold">Total</span>
                                            <span className="text-indigo-400 font-black text-lg">${therapist.hourly_rate}</span>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing || !selectedDate || !selectedTime}
                                        className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg transition-all premium-shadow shadow-indigo-500/20"
                                    >
                                        {processing ? 'Processing...' : 'Confirm Booking'}
                                    </button>
                                </form>

                                <p className="text-[10px] text-slate-500 text-center mt-6 uppercase tracking-widest font-bold">
                                    Secure Payment • Cancel Anytime
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
