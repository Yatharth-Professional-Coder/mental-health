import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-white mb-2">Join Us</h1>
                <p className="text-slate-400 text-sm">Start your journey to better mental health</p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Full Name</label>
                    <input
                        id="name"
                        name="name"
                        value={data.name}
                        className="w-full bg-slate-800/50 border-slate-700 rounded-xl text-white px-4 py-3 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                        autoComplete="name"
                        autoFocus
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="w-full bg-slate-800/50 border-slate-700 rounded-xl text-white px-4 py-3 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="w-full bg-slate-800/50 border-slate-700 rounded-xl text-white px-4 py-3 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Confirm Password</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="w-full bg-slate-800/50 border-slate-700 rounded-xl text-white px-4 py-3 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <div className="pt-2">
                    <button 
                        className="w-full premium-gradient py-4 rounded-xl text-white font-bold premium-shadow transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50" 
                        disabled={processing}
                    >
                        Create Account
                    </button>
                </div>

                <div className="text-center text-sm text-slate-500">
                    Already have an account?{' '}
                    <Link href={route('login')} className="text-indigo-400 font-bold hover:underline">
                        Sign In
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
