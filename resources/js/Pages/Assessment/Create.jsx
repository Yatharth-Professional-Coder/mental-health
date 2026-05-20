import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Battery, Moon, Zap, Activity, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';

export default function Create({ auth }) {
    const [step, setStep] = useState(1);
    const { data, setData, post, processing, errors } = useForm({
        energy_level: 5,
        sleep_quality: 5,
        mood: 'Neutral',
        stress_level: 5,
        physical_symptoms: [],
    });

    const symptoms = ['Headache', 'Back Pain', 'Nausea', 'Fatigue', 'Dizziness', 'Muscle Tension'];

    const toggleSymptom = (symptom) => {
        const current = [...data.physical_symptoms];
        if (current.includes(symptom)) {
            setData('physical_symptoms', current.filter(s => s !== symptom));
        } else {
            setData('physical_symptoms', [...current, symptom]);
        }
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const submit = (e) => {
        e.preventDefault();
        post(route('assessment.store'));
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-500/20 rounded-2xl text-indigo-400">
                                <Zap size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white">Energy & Vitality</h3>
                                <p className="text-slate-400">How would you rate your energy levels today?</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between text-white font-medium">
                                <span>Drained</span>
                                <span className="text-indigo-400 text-2xl font-bold">{data.energy_level}</span>
                                <span>Peak</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={data.energy_level}
                                onChange={e => setData('energy_level', parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                        </div>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-500/20 rounded-2xl text-emerald-400">
                                <Moon size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white">Sleep Quality</h3>
                                <p className="text-slate-400">How was your rest last night?</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between text-white font-medium">
                                <span>Restless</span>
                                <span className="text-emerald-400 text-2xl font-bold">{data.sleep_quality}</span>
                                <span>Deep</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={data.sleep_quality}
                                onChange={e => setData('sleep_quality', parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                            />
                        </div>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-rose-500/20 rounded-2xl text-rose-400">
                                <Activity size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white">Mood & Stress</h3>
                                <p className="text-slate-400">Rate your current stress level.</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between text-white font-medium">
                                <span>Calm</span>
                                <span className="text-rose-400 text-2xl font-bold">{data.stress_level}</span>
                                <span>Overwhelmed</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={data.stress_level}
                                onChange={e => setData('stress_level', parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
                            />
                        </div>
                    </motion.div>
                );
            case 4:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-500/20 rounded-2xl text-amber-400">
                                <Activity size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white">Physical Symptoms</h3>
                                <p className="text-slate-400">Select any symptoms you're currently experiencing.</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {symptoms.map(s => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => toggleSymptom(s)}
                                    className={`p-4 rounded-xl border transition-all ${
                                        data.physical_symptoms.includes(s)
                                            ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                                            : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500'
                                    }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-slate-200 leading-tight">Health Assessment</h2>}
        >
            <Head title="New Assessment" />

            <div className="py-12 bg-[#0f172a] min-h-[calc(100vh-65px)]">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <div className="glass p-8 space-y-12">
                        {/* Progress Header */}
                        <div className="flex justify-between items-center">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="flex flex-col items-center gap-2">
                                    <div className={`step-indicator ${step === i ? 'step-active' : 'step-pending'}`}>
                                        {step > i ? <CheckCircle size={20} /> : i}
                                    </div>
                                    <span className={`text-xs font-medium ${step === i ? 'text-indigo-400' : 'text-slate-500'}`}>
                                        {i === 1 ? 'Energy' : i === 2 ? 'Sleep' : i === 3 ? 'Stress' : 'Symptoms'}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Form Body */}
                        <form onSubmit={submit} className="min-h-[300px] flex flex-col justify-between">
                            <AnimatePresence mode="wait">
                                {renderStep()}
                            </AnimatePresence>

                            <div className="flex justify-between mt-12 pt-8 border-t border-slate-700/50">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    disabled={step === 1}
                                    className="flex items-center gap-2 text-slate-400 hover:text-white disabled:opacity-0 transition-opacity"
                                >
                                    <ChevronLeft size={20} /> Back
                                </button>

                                {step < 4 ? (
                                    <button
                                        type="button"
                                        onClick={nextStep}
                                        className="premium-gradient px-8 py-3 rounded-xl text-white font-bold premium-shadow flex items-center gap-2 hover:scale-105 transition-transform"
                                    >
                                        Next <ChevronRight size={20} />
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="premium-gradient px-12 py-3 rounded-xl text-white font-bold premium-shadow hover:scale-105 transition-transform disabled:opacity-50"
                                    >
                                        Complete Assessment
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
