import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#0f172a] pt-6 sm:justify-center sm:pt-0">
            <div className="mb-8">
                <Link href="/">
                    <ApplicationLogo className="h-20 w-20 fill-current text-indigo-500 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                </Link>
            </div>

            <div className="mt-6 w-full glass px-10 py-12 shadow-2xl sm:max-w-md">
                {children}
            </div>
        </div>
    );
}
