import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';

/* ---------- Icons (inline SVG, no extra package needed) ---------- */
const P = {
    users: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0" /><path d="M16 4.5a4 4 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    verified: <><path d="M12 2.5 14.6 5l3.5-.2.7 3.4 3 1.8-1.3 3.3 1.3 3.3-3 1.8-.7 3.4-3.5-.2L12 21.5 9.4 19l-3.5.2-.7-3.4-3-1.8 1.3-3.3-1.3-3.3 3-1.8.7-3.4L9.4 5z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    building: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
    hammer: <><path d="M14 7l3 3L7 20H4v-3z" /><path d="m13 8 3 3M15 3l6 6" /></>,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
    pin: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
    id: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16a3 3 0 0 1 6 0M14 10h4M14 14h3" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
    home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

function Icon({ name, className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            {P[name] || P.user}
        </svg>
    );
}

function Field({ label, children }) {
    return (
        <div>
            <span className="text-[11px] text-gray-500 font-medium mb-1 block">{label}</span>
            {children}
        </div>
    );
}

const input = 'border border-gray-200 rounded-xl px-3 py-2 text-[13px] w-full outline-none bg-white focus:border-black focus:ring-2 focus:ring-black/5 transition';

const TYPE_STYLES = {
    individual: { icon: 'user', tile: 'bg-sky-50 text-sky-600', label: 'Individual' },
    agency: { icon: 'briefcase', tile: 'bg-violet-50 text-violet-600', label: 'Agency' },
    builder: { icon: 'hammer', tile: 'bg-orange-50 text-orange-600', label: 'Builder' },
};
const typeStyle = (t) => TYPE_STYLES[(t || '').toLowerCase()] || TYPE_STYLES.individual;

const STATUS_STYLES = {
    active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    inactive: 'bg-gray-100 text-gray-600 ring-gray-200',
    blocked: 'bg-red-50 text-red-700 ring-red-200',
};
const statusStyle = (s) => STATUS_STYLES[(s || '').toLowerCase()] || 'bg-gray-100 text-gray-600 ring-gray-200';

const initials = (name) =>
    String(name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('') || '?';

const waLink = (s) => {
    const n = String(s.whatsapp || s.phone || '').replace(/[^0-9]/g, '');
    return n ? `https://wa.me/${n}` : undefined;
};

function Avatar({ name, type, size = 'w-12 h-12 text-[15px]' }) {
    return (
        <div className={`${size} rounded-2xl ${typeStyle(type).tile} font-bold flex items-center justify-center shrink-0`}>
            {initials(name)}
        </div>
    );
}

function IconButton({ href, icon, label, className = '' }) {
    const disabled = !href;
    return (
        <a
            href={href}
            target={href?.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            title={label}
            aria-label={label}
            onClick={(e) => e.stopPropagation()}
            className={`w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center transition ${disabled ? 'opacity-40 pointer-events-none' : 'hover:bg-black hover:text-white hover:border-black'} ${className}`}
        >
            <Icon name={icon} className="w-4 h-4" />
        </a>
    );
}

export default function Sellers({ sellers = [] }) {
    const [showForm, setShowForm] = useState(false);
    const [view, setView] = useState('cards');
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const { data, setData, post, processing, reset, errors } = useForm({
        full_name: '', email: '', phone: '', whatsapp: '', password: '',
        seller_type: 'individual', cnic: '', company_name: '', office_address: '',
        city: 'Hyderabad', is_verified: 1, status: 'active',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/sellers', { onSuccess: () => { setShowForm(false); reset(); } });
    };

    /* ---- Stats ---- */
    const stats = useMemo(() => ({
        total: sellers.length,
        verified: sellers.filter((s) => s.is_verified).length,
        active: sellers.filter((s) => (s.status || '').toLowerCase() === 'active').length,
        agencies: sellers.filter((s) => (s.seller_type || '').toLowerCase() === 'agency').length,
    }), [sellers]);

    const typeCounts = useMemo(() => {
        const c = { all: sellers.length, individual: 0, agency: 0, builder: 0 };
        sellers.forEach((s) => { const k = (s.seller_type || '').toLowerCase(); if (c[k] !== undefined) c[k] += 1; });
        return c;
    }, [sellers]);

    /* ---- Filtering ---- */
    const filtered = sellers.filter((s) => {
        if (typeFilter !== 'all' && (s.seller_type || '').toLowerCase() !== typeFilter) return false;
        if (statusFilter !== 'all' && (s.status || '').toLowerCase() !== statusFilter) return false;
        if (search.trim()) {
            const q = search.toLowerCase().trim();
            const hay = [s.full_name, s.email, s.phone, s.whatsapp, s.cnic, s.company_name, s.office_address, s.city, String(s.id)].join(' ').toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    const resetFilters = () => { setSearch(''); setTypeFilter('all'); setStatusFilter('all'); };

    const statCards = [
        ['users', stats.total, 'Total sellers', 'bg-gray-100 text-gray-700'],
        ['verified', stats.verified, 'Verified', 'bg-sky-50 text-sky-600'],
        ['check', stats.active, 'Active', 'bg-emerald-50 text-emerald-600'],
        ['briefcase', stats.agencies, 'Agencies', 'bg-violet-50 text-violet-600'],
    ];

    const typeTabs = [['all', 'All', 'users'], ['individual', 'Individual', 'user'], ['agency', 'Agency', 'briefcase'], ['builder', 'Builder', 'hammer']];

    return (
        <AdminLayout title="Sellers">
            <style>{`
                @keyframes cardIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
                .card-in { animation: cardIn .35s ease both; }
                @media (prefers-reduced-motion: reduce) { .card-in { animation: none; } }
            `}</style>

            <div className="space-y-4">
                {/* ===== STATS ===== */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {statCards.map(([icon, val, label, tone]) => (
                        <div key={label} className="bg-white rounded-3xl border border-gray-100 p-4 sm:p-5 flex items-center gap-4">
                            <span className={`w-12 h-12 rounded-2xl ${tone} flex items-center justify-center shrink-0`}><Icon name={icon} className="w-6 h-6" /></span>
                            <div>
                                <p className="font-bold text-[24px] leading-none tracking-tight text-gray-900">{val}</p>
                                <p className="text-[12px] text-gray-400 mt-1">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ===== MAIN PANEL ===== */}
                <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6">
                    <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                        <div>
                            <h2 className="font-bold text-[18px] text-gray-900">All sellers</h2>
                            <p className="text-[12px] text-gray-400">Showing {filtered.length} of {sellers.length}{search ? ` for "${search}"` : ''}</p>
                        </div>
                        <button onClick={() => setShowForm(true)} className="bg-black text-white text-[12px] font-medium px-4 py-2.5 rounded-full inline-flex items-center gap-2 hover:bg-gray-800 transition">
                            <Icon name="plus" className="w-4 h-4" /> Add seller
                        </button>
                    </div>

                    {/* Search + view toggle */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-full px-4 py-2.5 flex-1 min-w-[220px]">
                            <Icon name="search" className="w-4 h-4 text-gray-400" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by name, email, phone, CNIC, company or city"
                                className="bg-transparent outline-none text-[13px] flex-1 placeholder:text-gray-400"
                            />
                            {search && <button onClick={() => setSearch('')} className="text-gray-400 hover:text-black" aria-label="Clear search"><Icon name="close" className="w-4 h-4" /></button>}
                        </div>
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-gray-200 rounded-full px-4 py-2.5 text-[12px] font-medium outline-none bg-white hover:border-black" aria-label="Filter by status">
                            <option value="all">All status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="blocked">Blocked</option>
                        </select>
                        <div className="flex border border-gray-200 rounded-full p-1">
                            <button onClick={() => setView('cards')} aria-label="Card view" title="Card view" className={`w-9 h-9 rounded-full flex items-center justify-center transition ${view === 'cards' ? 'bg-black text-white' : 'text-gray-500 hover:text-black'}`}><Icon name="grid" className="w-4 h-4" /></button>
                            <button onClick={() => setView('table')} aria-label="Table view" title="Table view" className={`w-9 h-9 rounded-full flex items-center justify-center transition ${view === 'table' ? 'bg-black text-white' : 'text-gray-500 hover:text-black'}`}><Icon name="list" className="w-4 h-4" /></button>
                        </div>
                    </div>

                    {/* Type tabs */}
                    <div className="flex gap-2 overflow-x-auto pb-1 mb-5 -mx-1 px-1">
                        {typeTabs.map(([key, label, icon]) => (
                            <button key={key} onClick={() => setTypeFilter(key)} className={`shrink-0 px-4 py-2 rounded-full text-[12px] font-medium border inline-flex items-center gap-2 transition ${typeFilter === key ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-200 hover:border-black'}`}>
                                <Icon name={icon} className="w-3.5 h-3.5" /> {label}
                                <span className={`text-[10px] ${typeFilter === key ? 'text-white/70' : 'text-gray-400'}`}>{typeCounts[key]}</span>
                            </button>
                        ))}
                    </div>

                    {/* ===== EMPTY STATE ===== */}
                    {filtered.length === 0 && (
                        <div className="text-center py-14">
                            <div className="w-14 h-14 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-3"><Icon name={sellers.length === 0 ? 'users' : 'search'} className="w-7 h-7" /></div>
                            <p className="text-[14px] text-gray-500">
                                {sellers.length === 0 ? 'There are no sellers yet. Add your first one to get started.' : 'No sellers match your search or filters.'}
                            </p>
                            <button onClick={sellers.length === 0 ? () => setShowForm(true) : resetFilters} className="mt-4 bg-black text-white px-5 py-2.5 rounded-full text-[12px] font-medium">
                                {sellers.length === 0 ? 'Add seller' : 'Reset filters'}
                            </button>
                        </div>
                    )}

                    {/* ===== CARD VIEW ===== */}
                    {filtered.length > 0 && view === 'cards' && (
                        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {filtered.map((s, i) => {
                                const ts = typeStyle(s.seller_type);
                                return (
                                    <article key={s.id} style={{ animationDelay: `${Math.min(i, 9) * 40}ms` }} className="card-in border border-gray-200 hover:border-gray-400 rounded-3xl p-5 transition-colors flex flex-col">
                                        <div className="flex items-start gap-3">
                                            <Avatar name={s.full_name} type={s.seller_type} />
                                            <div className="min-w-0 flex-1">
                                                <p className="font-bold text-[15px] text-gray-900 truncate flex items-center gap-1.5">
                                                    {s.full_name}
                                                    {s.is_verified ? <Icon name="verified" className="w-4 h-4 text-sky-500 shrink-0" /> : null}
                                                </p>
                                                <p className="text-[11px] text-gray-400">ID #{s.id}</p>
                                            </div>
                                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ring-inset capitalize ${statusStyle(s.status)}`}>{s.status}</span>
                                        </div>

                                        <div className="flex flex-wrap gap-2 mt-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${ts.tile}`}><Icon name={ts.icon} className="w-3.5 h-3.5" /> {ts.label}</span>
                                            {s.city && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-gray-100 text-gray-600"><Icon name="pin" className="w-3.5 h-3.5" /> {s.city}</span>}
                                            {s.properties_count !== undefined && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-gray-100 text-gray-600"><Icon name="home" className="w-3.5 h-3.5" /> {s.properties_count} properties</span>}
                                        </div>

                                        <div className="mt-4 space-y-2.5 text-[13px] text-gray-600">
                                            <p className="flex items-center gap-2.5 min-w-0"><Icon name="mail" className="w-4 h-4 text-gray-400 shrink-0" /><span className="truncate">{s.email || '-'}</span></p>
                                            <p className="flex items-center gap-2.5"><Icon name="phone" className="w-4 h-4 text-gray-400 shrink-0" />{s.phone || '-'}</p>
                                            {(s.company_name || s.office_address) && (
                                                <p className="flex items-start gap-2.5 min-w-0"><Icon name="building" className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                                                    <span className="min-w-0">
                                                        <span className="block truncate">{s.company_name || '-'}</span>
                                                        {s.office_address && <span className="block text-[11px] text-gray-400 truncate">{s.office_address}</span>}
                                                    </span>
                                                </p>
                                            )}
                                            {s.cnic && <p className="flex items-center gap-2.5"><Icon name="id" className="w-4 h-4 text-gray-400 shrink-0" />{s.cnic}</p>}
                                        </div>

                                        <div className="flex gap-2 mt-5 pt-4 border-t border-gray-100">
                                            <IconButton href={s.phone ? `tel:${s.phone}` : undefined} icon="phone" label="Call" />
                                            <IconButton href={waLink(s)} icon="chat" label="WhatsApp" />
                                            <IconButton href={s.email ? `mailto:${s.email}` : undefined} icon="mail" label="Email" />
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}

                    {/* ===== TABLE VIEW ===== */}
                    {filtered.length > 0 && view === 'table' && (
                        <div className="overflow-x-auto rounded-2xl border border-gray-100">
                            <table className="w-full text-left min-w-[900px]">
                                <thead>
                                    <tr className="text-[11px] text-gray-400 bg-gray-50">
                                        <th className="py-3 px-4 font-medium">Seller</th>
                                        <th className="py-3 px-4 font-medium">Email / Phone</th>
                                        <th className="py-3 px-4 font-medium">Type</th>
                                        <th className="py-3 px-4 font-medium">CNIC</th>
                                        <th className="py-3 px-4 font-medium">Company</th>
                                        <th className="py-3 px-4 font-medium">City</th>
                                        <th className="py-3 px-4 font-medium">Status</th>
                                        <th className="py-3 px-4 font-medium">Contact</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((s) => {
                                        const ts = typeStyle(s.seller_type);
                                        return (
                                            <tr key={s.id} className="border-t border-gray-100 text-[13px] hover:bg-gray-50 transition-colors">
                                                <td className="py-3 px-4">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar name={s.full_name} type={s.seller_type} size="w-10 h-10 text-[13px]" />
                                                        <div>
                                                            <p className="font-medium text-gray-900 flex items-center gap-1.5">{s.full_name}{s.is_verified ? <Icon name="verified" className="w-4 h-4 text-sky-500" /> : null}</p>
                                                            <p className="text-[11px] text-gray-400">ID #{s.id}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-4"><p>{s.email}</p><p className="text-[11px] text-gray-400">{s.phone}{s.whatsapp ? ` / WA: ${s.whatsapp}` : ''}</p></td>
                                                <td className="py-3 px-4"><span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${ts.tile}`}><Icon name={ts.icon} className="w-3.5 h-3.5" /> {ts.label}</span></td>
                                                <td className="py-3 px-4">{s.cnic || '-'}</td>
                                                <td className="py-3 px-4">{s.company_name || '-'}<p className="text-[11px] text-gray-400">{s.office_address || ''}</p></td>
                                                <td className="py-3 px-4">{s.city}</td>
                                                <td className="py-3 px-4"><span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ring-inset capitalize ${statusStyle(s.status)}`}>{s.status}</span></td>
                                                <td className="py-3 px-4">
                                                    <div className="flex gap-1.5">
                                                        <IconButton href={s.phone ? `tel:${s.phone}` : undefined} icon="phone" label="Call" />
                                                        <IconButton href={waLink(s)} icon="chat" label="WhatsApp" />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* ===== FLOW HINT ===== */}
                    <div className="mt-5 p-4 bg-gray-50 rounded-2xl text-[12px] text-gray-500 flex items-start gap-3">
                        <span className="w-8 h-8 rounded-xl bg-white text-gray-700 flex items-center justify-center shrink-0 shadow-sm"><Icon name="home" className="w-4 h-4" /></span>
                        <p className="leading-relaxed">
                            This page only adds a seller. To add a seller together with a property, use{' '}
                            <Link href="/admin/properties" className="text-black font-bold underline inline-flex items-center gap-1">the Properties page <Icon name="arrow" className="w-3 h-3" /></Link>.
                        </p>
                    </div>
                </div>
            </div>

            {/* ===== ADD SELLER MODAL ===== */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <form onSubmit={submit} className="bg-white rounded-3xl p-6 w-full max-w-[650px] max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-3">
                                <span className="w-10 h-10 rounded-2xl bg-gray-100 text-gray-700 flex items-center justify-center"><Icon name="user" className="w-5 h-5" /></span>
                                <div>
                                    <h2 className="font-bold text-[18px] leading-tight">Add new seller</h2>
                                    <p className="text-[12px] text-gray-400">Seller details only. Name, email and phone are required.</p>
                                </div>
                            </div>
                            <button type="button" onClick={() => setShowForm(false)} className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center" aria-label="Close"><Icon name="close" className="w-5 h-5" /></button>
                        </div>

                        {(errors.full_name || errors.email || errors.phone) && (
                            <div className="bg-red-50 text-red-700 rounded-xl p-3 mb-4 text-[12px] space-y-1">
                                {errors.full_name && <p>Full name is required.</p>}
                                {errors.email && <p>Email is required, or it is already used by another seller.</p>}
                                {errors.phone && <p>Phone is required.</p>}
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                            <Field label="Full name *"><input required placeholder="Ali Khan" value={data.full_name} onChange={e => setData('full_name', e.target.value)} className={input} /></Field>
                            <Field label="Email *"><input required type="email" placeholder="ali@gmail.com" value={data.email} onChange={e => setData('email', e.target.value)} className={input} /></Field>
                            <Field label="Phone *"><input required placeholder="03001234567" value={data.phone} onChange={e => setData('phone', e.target.value)} className={input} /></Field>
                            <Field label="WhatsApp"><input placeholder="03001234567" value={data.whatsapp} onChange={e => setData('whatsapp', e.target.value)} className={input} /></Field>
                            <Field label="Password"><input type="password" placeholder="Password" value={data.password} onChange={e => setData('password', e.target.value)} className={input} /></Field>
                            <Field label="Seller type"><select value={data.seller_type} onChange={e => setData('seller_type', e.target.value)} className={input}><option value="individual">Individual</option><option value="agency">Agency</option><option value="builder">Builder</option></select></Field>
                            <Field label="CNIC"><input placeholder="4130412345671" value={data.cnic} onChange={e => setData('cnic', e.target.value)} className={input} /></Field>
                            <Field label="Company name"><input placeholder="Ali Properties" value={data.company_name} onChange={e => setData('company_name', e.target.value)} className={input} /></Field>
                            <Field label="Office address"><input placeholder="Latifabad, Hyderabad" value={data.office_address} onChange={e => setData('office_address', e.target.value)} className={input} /></Field>
                            <Field label="City"><input placeholder="Hyderabad" value={data.city} onChange={e => setData('city', e.target.value)} className={input} /></Field>
                            <Field label="Verified?"><select value={data.is_verified} onChange={e => setData('is_verified', e.target.value)} className={input}><option value={1}>Yes</option><option value={0}>No</option></select></Field>
                            <Field label="Status"><select value={data.status} onChange={e => setData('status', e.target.value)} className={input}><option value="active">Active</option><option value="inactive">Inactive</option><option value="blocked">Blocked</option></select></Field>
                        </div>

                        <div className="flex gap-2">
                            <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 hover:border-black py-3 rounded-full text-[13px] font-medium transition">Cancel</button>
                            <button disabled={processing} className="flex-[2] bg-black text-white py-3 rounded-full text-[13px] font-medium hover:bg-gray-800 transition disabled:opacity-60">{processing ? 'Saving...' : 'Save seller'}</button>
                        </div>
                    </form>
                </div>
            )}
        </AdminLayout>
    );
}