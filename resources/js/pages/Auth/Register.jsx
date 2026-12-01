import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
       phone: '', 
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        admin_code: '', 
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div className="min-h-screen bg-white text-black font-sans">
            <Head title="Register" />
            <nav className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
                <Link href="/" className="text-xl font-black tracking-tight">⬢ BRIX</Link>
                <Link href="/login" className="bg-black text-white text-[12px] px-4 py-2 rounded-full font-semibold">Log In</Link>
            </nav>

            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-16 flex flex-col items-center">
                <h1 className="text-[48px] md:text-[72px] leading-[0.9] font-black tracking-tighter text-center">Join BRIX.</h1>
                <p className="text-[13px] text-gray-600 mt-3 text-center">Create your account to start your real estate journey.</p>

                <div className="w-full max-w-md mt-10 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="text-[12px] font-semibold">Full Name</label>
                            <input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black" placeholder="Your name" />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label className="text-[12px] font-semibold">Email</label>
                            <input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black" placeholder="you@email.com" />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                        <div>
                            <label className="text-[12px] font-semibold">Phone</label>
                            <input type="text" value={data.phone} onChange={(e) => setData('phone', e.target.value)} className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black" placeholder="+1 (555) 123-4567" />
                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                        </div> 
                        
                        <div>
                            <label className="text-[12px] font-semibold">Password</label>
                            <input type="password" value={data.password} onChange={(e) => setData('password', e.target.value)} className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black" placeholder="••••••••" />
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                        </div>
                        <div>
                            <label className="text-[12px] font-semibold">Confirm Password</label>
                            <input type="password" value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black" placeholder="••••••••" />
                            {errors.password_confirmation && <p className="text-red-500 text-xs mt-1">{errors.password_confirmation}</p>}
                        </div>
                        <div>
    <label className="text-[12px] font-semibold">Admin Code (Optional)</label>
    <input type="text" value={data.admin_code} onChange={(e) => setData('admin_code', e.target.value)} className="mt-1 w-full border border-gray-300 rounded-full px-4 py-3 text-sm outline-none focus:border-black" placeholder="Agar Admin ho to code likho" />
</div> 

                        <button disabled={processing} className="w-full bg-black text-white text-sm px-6 py-3 rounded-full font-medium hover:opacity-90">
                            {processing ? 'Creating...' : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-[13px] text-gray-600 mt-6">
                        Already have an account? <Link href={route('login')} className="text-black font-bold underline">Log In</Link>
                    </p>
                </div>
            </div>
            <footer className="text-center py-6 text-xs text-gray-400">© 2026 BRIX Real Estate - All Rights Reserved</footer>
        </div>
    );
} 
