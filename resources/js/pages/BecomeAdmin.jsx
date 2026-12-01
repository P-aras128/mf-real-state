import { useForm } from '@inertiajs/react';

export default function BecomeAdmin({ errors }) {
    const { data, setData, post } = useForm({ code: '' });
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={(e) => { e.preventDefault(); post('/become-admin'); }} className="bg-white p-8 rounded-2xl shadow w-[350px]">
                <h1 className="text-xl font-bold text-center mb-1">Become Admin</h1>
                <p className="text-center text-sm text-gray-500 mb-5">Secret Admin Code dalo</p>
                <input type="password" value={data.code} onChange={(e) => setData('code', e.target.value)} placeholder="ADMIN123" className="w-full border rounded-full px-4 py-3 outline-none" />
                {errors.code && <p className="text-red-500 text-sm mt-2 text-center">{errors.code}</p>}
                <button className="w-full bg-black text-white py-3 rounded-full mt-4">Make Me Admin</button>
            </form>
        </div>
    );
} 