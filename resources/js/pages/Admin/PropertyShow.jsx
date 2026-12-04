import AdminLayout from '@/Layouts/AdminLayout';
import { Link } from '@inertiajs/react';
import { useState, useEffect, useMemo, useCallback } from 'react';

/* ---------- Icons (inline SVG, no extra package needed) ---------- */
const P = {
    back: <path d="M19 12H5M12 19l-7-7 7-7" />,
    pin: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
    star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
    share: <><path d="M12 3v12M7 8l5-5 5 5" /><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 20h14" /></>,
    bed: <><path d="M2 18v-7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" /><path d="M2 15h20M6 9V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M2 18v2M22 18v2" /></>,
    bath: <><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" /><path d="M6 12V6a2 2 0 0 1 4 0M6 19l-1 2M18 19l1 2" /></>,
    kitchen: <path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M18 21V3c-2 1-3 4-3 8h3" />,
    sofa: <><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" /><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2" /></>,
    chair: <><path d="M7 4h10v8H7z" /><path d="M5 12h14v3H5zM7 15v6M17 15v6" /></>,
    dining: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>,
    car: <><path d="M5 16v-5l2-5h10l2 5v5" /><path d="M3 16h18v3H3zM7 13h.01M17 13h.01" /></>,
    ruler: <><path d="M3 17 17 3l4 4L7 21z" /><path d="m8 12 2 2M11 9l2 2M14 6l2 2" /></>,
    home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
    door: <><rect x="6" y="3" width="12" height="18" rx="1" /><path d="M14 12h.01" /></>,
    stairs: <path d="M3 20h5v-4h4v-4h4V8h5" />,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
    zoomIn: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></>,
    zoomOut: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M8 11h6" /></>,
    fullscreen: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    left: <path d="m15 6-6 6 6 6" />,
    right: <path d="m9 6 6 6-6 6" />,
    play: <path d="M7 4v16l13-8z" />,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
    video: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 8-6 4 6 4z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    check: <path d="m5 12 5 5 9-10" />,
    sparkle: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />,
    key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M16 7l3 3" /></>,
    tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function Icon({ name, className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            {P[name] || P.home}
        </svg>
    );
}

const STATUS_STYLES = {
    active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    sold: 'bg-red-50 text-red-700 ring-red-200',
};

const mediaUrl = (m) => `/storage/${m?.file_path}`;

function Card({ title, icon, children, className = '' }) {
    return (
        <section className={`bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 ${className}`}>
            {title && (
                <h3 className="font-bold text-[16px] text-gray-900 mb-4 flex items-center gap-2.5">
                    {icon && <span className="w-8 h-8 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center"><Icon name={icon} className="w-4 h-4" /></span>}
                    {title}
                </h3>
            )}
            {children}
        </section>
    );
}

export default function PropertyShow({ property }) {
    const p = property;

    /* Cover first, then the rest in their original order */
    const media = useMemo(() => {
        const list = [...(p.media || [])];
        return list.sort((a, b) => (b.is_cover == 1) - (a.is_cover == 1));
    }, [p.media]);
    const images = media.filter((m) => m.type === 'image');
    const videos = media.filter((m) => m.type === 'video');

    const [lightbox, setLightbox] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [zoom, setZoom] = useState(1);
    const [toast, setToast] = useState('');

    const next = useCallback(() => { setActiveIndex((i) => (i + 1) % media.length); setZoom(1); }, [media.length]);
    const prev = useCallback(() => { setActiveIndex((i) => (i - 1 + media.length) % media.length); setZoom(1); }, [media.length]);
    const openLightbox = (idx) => { setActiveIndex(idx); setZoom(1); setLightbox(true); };

    /* Keyboard + page scroll lock while the lightbox is open */
    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'Escape') setLightbox(false);
        };
        window.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
    }, [lightbox, next, prev]);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(''), 2200);
        return () => clearTimeout(t);
    }, [toast]);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setToast('Link copied');
        } catch {
            setToast('Could not copy the link');
        }
    };

    const download = () => {
        const m = media[activeIndex];
        if (!m) return;
        const a = document.createElement('a');
        a.href = mediaUrl(m);
        a.download = '';
        a.click();
    };

    const status = (p.status || '').toLowerCase();
    const phone = p.seller?.phone || '';
    const waNumber = (p.seller?.whatsapp || p.seller?.phone || '').replace(/[^0-9]/g, '');
    const sellerName = p.seller?.full_name || p.seller?.name || 'Unknown seller';

    const address = [p.street_address, p.block ? `Block ${p.block}` : '', p.area_name, p.location, p.city, p.province].filter(Boolean).join(', ');

    const quickStats = [
        ['bed', p.bedrooms || 0, 'Bedrooms'],
        ['bath', p.bathrooms || 0, 'Bathrooms'],
        ['ruler', `${p.area_size || 0} ${p.area_unit || ''}`.trim(), 'Plot area'],
        ['home', p.covered_area ? `${p.covered_area} sq ft` : '-', 'Covered area'],
    ];

    const features = [
        ['kitchen', p.kitchens || 0, 'Kitchens'],
        ['sofa', p.living_rooms || 0, 'Living rooms'],
        ['chair', p.drawing_rooms || 0, 'Drawing rooms'],
        ['dining', p.dining_rooms || 0, 'Dining rooms'],
        ['layers', p.floors || 0, 'Floors'],
        ['stairs', p.floor_number || '-', 'Floor number'],
        ['door', p.balconies || 0, 'Balconies'],
        ['car', p.parking_spaces || 0, 'Parking spaces'],
        ['calendar', p.construction_year || '-', 'Built'],
        ['compass', p.facing || '-', 'Facing'],
    ];

    const infoRows = [
        ['Property ID', `#${p.id}`],
        ['Type', p.property_type],
        ['Category', p.category],
        ['Listing', p.listing_type],
        ['Facing', p.facing || '-'],
        ['Block', p.block || '-'],
        ['Area', `${p.area_size || 0} ${p.area_unit || ''}`],
        ['Status', p.status],
    ];

    /* Gallery mosaic: 1 big + 4 small */
    const mosaic = media.slice(0, 5);
    const remaining = media.length - 5;

    const Thumb = ({ m, idx, className = '' }) => (
        <button
            type="button"
            onClick={() => openLightbox(idx)}
            className={`relative overflow-hidden bg-gray-100 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${className}`}
            aria-label={`Open ${m.type} ${idx + 1}`}
        >
            {m.type === 'video' ? (
                <>
                    <video src={`${mediaUrl(m)}#t=0.1`} preload="metadata" className="w-full h-full object-cover bg-black" muted />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <span className="w-12 h-12 rounded-full bg-white/95 text-black flex items-center justify-center shadow-lg"><Icon name="play" className="w-5 h-5 ml-0.5" /></span>
                    </span>
                </>
            ) : (
                <img src={mediaUrl(m)} alt={m.title || p.title} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
            )}
            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
        </button>
    );

    return (
        <AdminLayout title={p.title}>
            <div className="max-w-[1100px] mx-auto pb-12">

                {/* ===== TOP BAR ===== */}
                <div className="flex items-center justify-between gap-3 mb-4">
                    <Link href="/admin/properties" className="inline-flex items-center gap-2 bg-white border border-gray-100 hover:border-black px-4 py-2.5 rounded-full text-[13px] font-medium transition">
                        <Icon name="back" className="w-4 h-4" /> All properties
                    </Link>
                    <button onClick={copyLink} className="inline-flex items-center gap-2 bg-white border border-gray-100 hover:border-black px-4 py-2.5 rounded-full text-[13px] font-medium transition">
                        <Icon name="share" className="w-4 h-4" /> Copy link
                    </button>
                </div>

                {/* ===== GALLERY MOSAIC ===== */}
                {media.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-dashed border-gray-200 h-[220px] flex flex-col items-center justify-center text-gray-400">
                        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-2"><Icon name="image" className="w-6 h-6" /></div>
                        <p className="text-[13px]">This property has no photos or videos yet.</p>
                    </div>
                ) : (
                    <div className="relative">
                        <div className={`grid gap-2 rounded-3xl overflow-hidden h-[260px] sm:h-[420px] ${mosaic.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-4 sm:grid-rows-2'}`}>
                            {mosaic.map((m, i) => (
                                <Thumb
                                    key={m.id}
                                    m={m}
                                    idx={i}
                                    className={i === 0 && mosaic.length > 1 ? 'col-span-2 sm:row-span-2' : (i > 2 ? 'hidden sm:block' : '')}
                                />
                            ))}
                        </div>
                        <div className="absolute top-4 left-4 flex gap-2">
                            {p.is_featured == 1 && (
                                <span className="inline-flex items-center gap-1.5 bg-amber-400 text-black text-[11px] font-bold px-3 py-1.5 rounded-full shadow"><Icon name="star" className="w-3.5 h-3.5" /> Featured</span>
                            )}
                        </div>
                        <button onClick={() => openLightbox(0)} className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-white text-black text-[12px] font-bold px-4 py-2.5 rounded-full shadow-lg hover:bg-gray-100 transition">
                            <Icon name="grid" className="w-4 h-4" />
                            Show all {media.length}
                            {remaining > 0 ? <span className="text-gray-400 font-medium">(+{remaining})</span> : null}
                        </button>
                        <div className="absolute bottom-4 left-4 hidden sm:flex gap-2">
                            <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur text-white text-[11px] px-3 py-1.5 rounded-full"><Icon name="image" className="w-3.5 h-3.5" /> {images.length}</span>
                            <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur text-white text-[11px] px-3 py-1.5 rounded-full"><Icon name="video" className="w-3.5 h-3.5" /> {videos.length}</span>
                        </div>
                    </div>
                )}

                {/* ===== TITLE + PRICE ===== */}
                <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 mt-4">
                    <div className="flex justify-between flex-wrap gap-4">
                        <div className="min-w-0 flex-1">
                            <div className="flex gap-2 flex-wrap">
                                <span className="inline-flex items-center gap-1.5 bg-black text-white text-[11px] px-3 py-1.5 rounded-full"><Icon name="tag" className="w-3.5 h-3.5" /> For {p.listing_type}</span>
                                <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 text-[11px] px-3 py-1.5 rounded-full font-medium"><Icon name="home" className="w-3.5 h-3.5" /> {p.property_type}</span>
                                <span className={`text-[11px] px-3 py-1.5 rounded-full font-medium ring-1 ring-inset capitalize ${STATUS_STYLES[status] || 'bg-gray-50 text-gray-600 ring-gray-200'}`}>{p.status}</span>
                            </div>
                            <h1 className="font-bold text-[24px] sm:text-[28px] mt-3 leading-tight tracking-tight text-gray-900">{p.title}</h1>
                            <p className="text-[13px] text-gray-500 mt-2 flex items-start gap-2"><Icon name="pin" className="w-4 h-4 mt-0.5 shrink-0 text-gray-400" /> <span>{address || 'Address not added'}</span></p>
                        </div>
                        <div className="sm:text-right">
                            <p className="text-[11px] text-gray-400">{p.listing_type === 'Rent' ? 'Rent' : 'Price'}</p>
                            <p className="font-bold text-[28px] sm:text-[32px] leading-none tracking-tight text-gray-900">{p.currency} {Number(p.price).toLocaleString()}</p>
                            <p className="text-[12px] text-gray-400 mt-2">ID #{p.id} · {p.category}</p>
                        </div>
                    </div>

                    {/* Quick stats strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                        {quickStats.map(([icon, val, label]) => (
                            <div key={label} className="flex items-center gap-3 bg-[#F7F7F8] rounded-2xl px-4 py-3">
                                <span className="w-10 h-10 rounded-xl bg-white text-gray-800 flex items-center justify-center shadow-sm shrink-0"><Icon name={icon} className="w-5 h-5" /></span>
                                <div className="min-w-0">
                                    <p className="font-bold text-[15px] leading-tight truncate">{val}</p>
                                    <p className="text-[11px] text-gray-400">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ===== DETAILS + SELLER ===== */}
                <div className="grid lg:grid-cols-3 gap-4 mt-4 items-start">
                    <div className="lg:col-span-2 space-y-4">

                        <Card title="About this property" icon="sparkle">
                            <p className="text-[14px] text-gray-600 leading-relaxed whitespace-pre-line">{p.description || 'No description has been added for this property.'}</p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                <span className="inline-flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-[12px]"><Icon name="sofa" className="w-3.5 h-3.5" /> {p.furnishing_status || '-'}</span>
                                <span className="inline-flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-[12px]"><Icon name="home" className="w-3.5 h-3.5" /> {p.property_condition || '-'}</span>
                                <span className="inline-flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-[12px]"><Icon name="key" className="w-3.5 h-3.5" /> {p.possession_status || '-'}</span>
                                <span className="inline-flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-[12px]"><Icon name="pin" className="w-3.5 h-3.5" /> {[p.location, p.city].filter(Boolean).join(', ') || '-'}</span>
                            </div>
                        </Card>

                        <Card title="Features and details" icon="check">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                                {features.map(([icon, val, label]) => (
                                    <div key={label} className="bg-[#F7F7F8] rounded-2xl p-3.5">
                                        <span className="w-9 h-9 rounded-xl bg-white text-gray-800 flex items-center justify-center shadow-sm"><Icon name={icon} className="w-4.5 h-4.5" /></span>
                                        <p className="font-bold text-[14px] mt-3 truncate">{val}</p>
                                        <p className="text-[11px] text-gray-400">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {videos.length > 0 && (
                            <Card title={`Videos (${videos.length})`} icon="video">
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {videos.map((v) => (
                                        <div key={v.id} className="rounded-2xl overflow-hidden border border-gray-100 bg-black">
                                            <video src={mediaUrl(v)} controls preload="metadata" className="w-full h-[210px]" />
                                            <p className="bg-white p-3 text-[13px] font-medium">{v.title || 'Property video'}</p>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}
                    </div>

                    {/* ===== SIDEBAR ===== */}
                    <div className="space-y-4 lg:sticky lg:top-5">
                        <div className="bg-[#111] text-white rounded-3xl p-6 shadow-xl">
                            <p className="text-[11px] text-white/50">Seller</p>
                            <div className="flex items-center gap-3 mt-3">
                                <div className="w-[52px] h-[52px] bg-white text-black rounded-2xl flex items-center justify-center font-bold text-[20px]">{sellerName[0]?.toUpperCase()}</div>
                                <div className="min-w-0">
                                    <p className="font-bold text-[16px] leading-tight truncate">{sellerName}</p>
                                    <p className="text-[12px] text-white/60 capitalize">{p.seller?.seller_type || 'Individual'} · {p.seller?.city || p.city}</p>
                                </div>
                            </div>
                            <div className="bg-white/10 rounded-2xl p-4 mt-4 text-[13px] space-y-3">
                                <p className="flex items-center gap-2.5"><Icon name="phone" className="w-4 h-4 text-white/60" /> {phone || '-'}</p>
                                <p className="flex items-center gap-2.5 break-all"><Icon name="mail" className="w-4 h-4 text-white/60 shrink-0" /> {p.seller?.email || '-'}</p>
                                <p className="flex items-center gap-2.5"><Icon name="chat" className="w-4 h-4 text-white/60" /> {p.seller?.whatsapp || phone || '-'}</p>
                            </div>
                            <a href={waNumber ? `https://wa.me/${waNumber}` : undefined} target="_blank" rel="noreferrer" className={`flex items-center justify-center gap-2 bg-[#25D366] text-black py-3.5 rounded-full font-bold text-[14px] mt-4 transition hover:brightness-95 ${waNumber ? '' : 'opacity-50 pointer-events-none'}`}>
                                <Icon name="chat" className="w-4 h-4" /> Message on WhatsApp
                            </a>
                            <a href={phone ? `tel:${phone}` : undefined} className={`flex items-center justify-center gap-2 bg-white text-black py-3.5 rounded-full font-bold text-[14px] mt-2 transition hover:bg-gray-100 ${phone ? '' : 'opacity-50 pointer-events-none'}`}>
                                <Icon name="phone" className="w-4 h-4" /> Call seller
                            </a>
                        </div>

                        <Card title="Property info" icon="tag" className="text-[13px]">
                            <div className="divide-y divide-gray-100">
                                {infoRows.map(([label, val]) => (
                                    <div key={label} className="flex justify-between py-2.5 first:pt-0 last:pb-0">
                                        <span className="text-gray-400">{label}</span>
                                        <b className="capitalize text-right">{val}</b>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>

            {/* ===== LIGHTBOX ===== */}
            {lightbox && media.length > 0 && (
                <div className="fixed inset-0 z-[100] bg-black flex flex-col select-none" role="dialog" aria-modal="true" aria-label="Property gallery">
                    <div className="flex justify-between items-center px-4 py-3 text-white">
                        <span className="text-[13px] font-medium bg-white/10 px-3 py-1.5 rounded-full">{activeIndex + 1} / {media.length}</span>
                        <div className="flex items-center gap-1">
                            {media[activeIndex]?.type === 'image' && (
                                <>
                                    <button onClick={() => setZoom((z) => Math.min(z + 0.5, 3))} title="Zoom in" aria-label="Zoom in" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"><Icon name="zoomIn" className="w-5 h-5" /></button>
                                    <button onClick={() => setZoom((z) => Math.max(z - 0.5, 1))} title="Zoom out" aria-label="Zoom out" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"><Icon name="zoomOut" className="w-5 h-5" /></button>
                                </>
                            )}
                            <button onClick={download} title="Download" aria-label="Download" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"><Icon name="download" className="w-5 h-5" /></button>
                            <button onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }} title="Fullscreen" aria-label="Fullscreen" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"><Icon name="fullscreen" className="w-5 h-5" /></button>
                            <button onClick={copyLink} title="Copy link" aria-label="Copy link" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"><Icon name="share" className="w-5 h-5" /></button>
                            <button onClick={() => setLightbox(false)} title="Close" aria-label="Close" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center ml-1"><Icon name="close" className="w-5 h-5" /></button>
                        </div>
                    </div>

                    <div className="flex-1 flex items-center justify-center relative overflow-hidden px-[60px]">
                        {media.length > 1 && (
                            <>
                                <button onClick={prev} aria-label="Previous" className="absolute left-3 z-20 w-11 h-11 text-white bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><Icon name="left" /></button>
                                <button onClick={next} aria-label="Next" className="absolute right-3 z-20 w-11 h-11 text-white bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><Icon name="right" /></button>
                            </>
                        )}

                        {media[activeIndex]?.type === 'video' ? (
                            <video key={media[activeIndex].id} src={mediaUrl(media[activeIndex])} controls autoPlay className="max-h-[calc(100vh-170px)] max-w-full object-contain" />
                        ) : (
                            <img
                                src={mediaUrl(media[activeIndex])}
                                alt={media[activeIndex]?.title || p.title}
                                className="max-h-[calc(100vh-170px)] max-w-full object-contain transition-transform duration-300 cursor-zoom-in"
                                style={{ transform: `scale(${zoom})` }}
                                onClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
                            />
                        )}

                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur text-white text-[12px] px-4 py-1.5 rounded-full whitespace-nowrap inline-flex items-center gap-2">
                            <Icon name={media[activeIndex]?.type === 'video' ? 'video' : 'image'} className="w-3.5 h-3.5" />
                            {media[activeIndex]?.title || p.title}
                        </div>
                    </div>

                    <div className="bg-black py-2 px-2 overflow-x-auto flex gap-2 justify-start sm:justify-center">
                        {media.map((m, idx) => (
                            <button key={m.id} onClick={() => { setActiveIndex(idx); setZoom(1); }} aria-label={`Go to item ${idx + 1}`} className={`shrink-0 w-[80px] h-[60px] rounded-lg overflow-hidden relative border-2 transition ${activeIndex === idx ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100'}`}>
                                {m.type === 'video' ? (
                                    <>
                                        <video src={`${mediaUrl(m)}#t=0.1`} preload="metadata" className="w-full h-full object-cover bg-black" muted />
                                        <span className="absolute inset-0 flex items-center justify-center text-white"><Icon name="play" className="w-4 h-4" /></span>
                                    </>
                                ) : (
                                    <img src={mediaUrl(m)} alt="" className="w-full h-full object-cover" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* ===== TOAST ===== */}
            {toast && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] bg-black text-white text-[13px] px-5 py-3 rounded-full shadow-xl inline-flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4" /> {toast}
                </div>
            )}
        </AdminLayout>
    );
}