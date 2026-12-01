import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans">
            <Head title="Log in" />
            {/* NAVBAR - Landing jaisa */}
            <nav className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
                <Link href="/" className="text-xl font-black tracking-tight">⬢ BRIX</Link>
                <Link href="/register" className="bg-black text-white text-[12px] px-4 py-2 rounded-full font-semibold">Start your inquiry</Link>
            </nav>

            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-16 flex flex-col items-center">
                <h1 className="text-[48px] md:text-[72px] leading-[0.9] font-black tracking-tighter text-center">Welcome Back.</h1>
                <p className="text-[13px] text-gray-600 mt-3 text-center">Discover your dream home with a trusted advisory partner.</p>

                <div className="w-full max-w-md mt-10 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                    {status && <div className="mb-4 text-sm font-medium text-green-600">{status}</div>}

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="text-[12px] font-semibold">Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black"
                                placeholder="you@email.com"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="text-[12px] font-semibold">Password</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                        </div>

                        <div className="flex items-center justify-between text-[13px]">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input type="checkbox" checked={data.remember} onChange={(e) => setData('remember', e.target.checked)} className="accent-black" />
                                Remember me
                            </label>
                            {canResetPassword && <Link href={route('password.request')} className="underline font-medium">Forgot password?</Link>}
                        </div>

                        <button disabled={processing} className="w-full bg-black text-white text-sm px-6 py-3 rounded-full font-medium hover:opacity-90">
                            {processing ? 'Logging in...' : 'Log In'}
                        </button>
                    </form>

                    <p className="text-center text-[13px] text-gray-600 mt-6">
                        Don't have an account? <Link href={route('register')} className="text-black font-bold underline">Sign Up</Link>
                    </p>
                </div>
            </div>
            <footer className="text-center py-6 text-xs text-gray-400">© 2026 BRIX Real Estate - All Rights Reserved</footer>
        </div>
    );
} 