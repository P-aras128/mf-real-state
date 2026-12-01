import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, Link } from '@inertiajs/react';
import { useState } from 'react';

function Field({ label, children }) {
    return (
        <div>
            <span className="text-[11px] text-gray-500 font-medium mb-1 block">{label}</span>
            {children}
        </div>
    );
}
const input = "border rounded-xl px-3 py-2 text-[13px] w-full outline-none focus:border-black";

export default function Sellers({ sellers }) {
    const [showForm, setShowForm] = useState(false);
    const { data, setData, post, processing, reset, errors } = useForm({
        full_name: '', email: '', phone: '', whatsapp: '', password: '',
        seller_type: 'individual', cnic: '', company_name: '', office_address: '',
        city: 'Hyderabad', is_verified: 1, status: 'active',
    });
    const submit = (e) => { e.preventDefault(); post('/admin/sellers', { onSuccess: () => { setShowForm(false); reset(); } }); };
    return (
        <AdminLayout title="Sellers">
            <div className="bg-white rounded-2xl p-5">
                <div className="flex justify-between items-center mb-4">
                    <div><h2 className="font-bold text-[16px]">All Sellers</h2><p className="text-[12px] text-gray-400">{sellers.length} sellers found - Backend se sellers table show ho rahi hai</p></div>
                    <button onClick={() => setShowForm(true)} className="bg-black text-white text-[12px] px-4 py-2 rounded-full">+ Add Seller</button>
                </div>
                <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[900px]">
                    <thead><tr className="text-[11px] text-gray-400 border-b"><th className="py-3 font-medium">SELLER</th><th className="py-3 font-medium">EMAIL / PHONE</th><th className="py-3 font-medium">TYPE</th><th className="py-3 font-medium">CNIC</th><th className="py-3 font-medium">COMPANY</th><th className="py-3 font-medium">CITY</th><th className="py-3 font-medium">STATUS</th></tr></thead>
                    <tbody>
                        {sellers.length === 0 ? (<tr><td colSpan="7" className="text-center py-10 text-gray-400 text-[13px]">Abhi koi seller nahi hai.</td></tr>) : sellers.map((s) => (
                            <tr key={s.id} className="border-b text-[13px] hover:bg-gray-50">
                                <td className="py-3"><p className="font-medium">{s.full_name}</p><p className="text-[11px] text-gray-400">ID: #{s.id} {s.is_verified ? '• Verified' : ''}</p></td>
                                <td className="py-3"><p>{s.email}</p><p className="text-[11px] text-gray-400">{s.phone} {s.whatsapp ? `/ WA: ${s.whatsapp}` : ''}</p></td>
                                <td className="py-3 capitalize">{s.seller_type}</td><td className="py-3">{s.cnic || '-'}</td>
                                <td className="py-3">{s.company_name || '-'}<p className="text-[11px] text-gray-400">{s.office_address || ''}</p></td>
                                <td className="py-3">{s.city}</td>
                                <td className="py-3"><span className={`px-2 py-1 rounded-full text-[11px] ${s.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{s.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
                <div className="mt-4 p-3 bg-gray-50 rounded-xl text-[12px] text-gray-500">Flow: <Link href="/admin/properties" className="text-black font-bold underline">Properties page</Link> se Add Property karo to pehle seller, phir property add hogi. Yahan se sirf seller add hoga.</div>
            </div>
            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <form onSubmit={submit} className="bg-white rounded-2xl p-6 w-full max-w-[650px] max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4"><h2 className="font-bold text-[18px]">Add New Seller - Sirf Seller Ki Details</h2><button type="button" onClick={() => setShowForm(false)} className="text-xl">✕</button></div>
                        {errors.full_name && <p className="text-red-500 text-[12px] mb-2">Full Name zaroori hai</p>}
                        {errors.email && <p className="text-red-500 text-[12px] mb-2">Email zaroori hai / pehle se hai</p>}
                        {errors.phone && <p className="text-red-500 text-[12px] mb-2">Phone zaroori hai</p>}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <Field label="Full Name *"><input required placeholder="Ali Khan" value={data.full_name} onChange={e => setData('full_name', e.target.value)} className={input} /></Field>
                            <Field label="Email *"><input required type="email" placeholder="ali@gmail.com" value={data.email} onChange={e => setData('email', e.target.value)} className={input} /></Field>
                            <Field label="Phone *"><input required placeholder="03001234567" value={data.phone} onChange={e => setData('phone', e.target.value)} className={input} /></Field>
                            <Field label="WhatsApp"><input placeholder="03001234567" value={data.whatsapp} onChange={e => setData('whatsapp', e.target.value)} className={input} /></Field>
                            <Field label="Password"><input type="password" placeholder="password" value={data.password} onChange={e => setData('password', e.target.value)} className={input} /></Field>
                            <Field label="Seller Type"><select value={data.seller_type} onChange={e => setData('seller_type', e.target.value)} className={input}><option value="individual">Individual</option><option value="agency">Agency</option><option value="builder">Builder</option></select></Field>
                            <Field label="CNIC"><input placeholder="4130412345671" value={data.cnic} onChange={e => setData('cnic', e.target.value)} className={input} /></Field>
                            <Field label="Company Name"><input placeholder="Ali Properties" value={data.company_name} onChange={e => setData('company_name', e.target.value)} className={input} /></Field>
                            <Field label="Office Address"><input placeholder="Latifabad, Hyderabad" value={data.office_address} onChange={e => setData('office_address', e.target.value)} className={input} /></Field>
                            <Field label="City"><input placeholder="Hyderabad" value={data.city} onChange={e => setData('city', e.target.value)} className={input} /></Field>
                            <Field label="Verified?"><select value={data.is_verified} onChange={e => setData('is_verified', e.target.value)} className={input}><option value={1}>Yes</option><option value={0}>No</option></select></Field>
                            <Field label="Status"><select value={data.status} onChange={e => setData('status', e.target.value)} className={input}><option value="active">Active</option><option value="inactive">Inactive</option><option value="blocked">Blocked</option></select></Field>
                        </div>
                        <button disabled={processing} className="w-full bg-black text-white py-3 rounded-full text-[13px] font-medium">{processing ? 'Saving...' : 'Save Seller'}</button>
                    </form>
                </div>
            )}
        </AdminLayout>
    );
} 