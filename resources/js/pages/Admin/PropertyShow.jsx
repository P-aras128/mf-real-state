import AdminLayout from '@/Layouts/AdminLayout';
import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function PropertyShow({ property }) {
    const p = property;
    const media = p.media || [];
    const images = media.filter(m => m.type === 'image');
    const videos = media.filter(m => m.type === 'video');
    const [showGallery, setShowGallery] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightbox, setLightbox] = useState(false);
    const [zoom, setZoom] = useState(1);

    const next = () => { setActiveIndex((i) => (i + 1) % media.length); setZoom(1); };
    const prev = () => { setActiveIndex((i) => (i - 1 + media.length) % media.length); setZoom(1); };

    // Keyboard - Arrow se aage peeche, Esc se band
    useEffect(() => {
        if (!lightbox) return;
        const fn = (e) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'Escape') setLightbox(false);
        };
        window.addEventListener('keydown', fn);
        return () => window.removeEventListener('keydown', fn);
    }, [lightbox, activeIndex]);

    const openLightbox = (idx) => { setActiveIndex(idx); setZoom(1); setLightbox(true); };

    return (
        <AdminLayout title={p.title}>
            <div className="max-w-[1050px] mx-auto pb-10">

                <Link href="/admin/properties" className="bg-white px-4 py-2.5 rounded-full shadow-sm text-[13px] font-medium inline-block mb-4">← Back</Link>

                {/* ===== PROPERTY TITLE CARD ===== */}
                <div className="bg-white rounded-[24px] p-6 shadow-sm">
                    <div className="flex justify-between flex-wrap gap-3">
                        <div>
                            <div className="flex gap-2 flex-wrap">
                                <span className="bg-black text-white text-[11px] px-3 py-1.5 rounded-full">{p.listing_type} • {p.property_type}</span>
                                <span className="bg-emerald-100 text-emerald-700 text-[11px] px-3 py-1.5 rounded-full font-medium">{p.status}</span>
                                {p.is_featured == 1 && <span className="bg-amber-100 text-amber-700 text-[11px] px-3 py-1.5 rounded-full font-medium">⭐ Featured</span>}
                            </div>
                            <h1 className="font-bold text-[26px] mt-3 leading-tight">{p.title}</h1>
                            <p className="text-[13px] text-gray-500 mt-1">📍 {p.street_address ? `${p.street_address}, ` : ''}{p.area_name}, {p.location}, {p.city}, {p.province} {p.block ? `- Block ${p.block}` : ''}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[11px] text-gray-400">Price</p>
                            <p className="font-bold text-[28px] leading-none">{p.currency} {Number(p.price).toLocaleString()}</p>
                            <p className="text-[12px] text-gray-400 mt-1">ID: #{p.id} • {p.category}</p>
                        </div>
                    </div>
                </div>

                {/* ===== 👇 GALLERY BUTTON - SIRF YEHI HOGA ===== */}
                <div className="bg-white rounded-[24px] p-6 shadow-sm mt-5">
                    <div className="flex justify-between items-center flex-wrap gap-3">
                        <div className="flex items-center gap-4">
                            {/* Chhoti si preview - pehli 3 pics */}
                            <div className="flex -space-x-3">
                                {media.slice(0, 3).map((m) => (
                                    <div key={m.id} className="w-[48px] h-[48px] rounded-full overflow-hidden border-2 border-white shadow">
                                        {m.type === 'video' ? <video src={`/storage/${m.file_path}`} className="w-full h-full object-cover bg-black" muted /> : <img src={`/storage/${m.file_path}`} className="w-full h-full object-cover" />}
                                    </div>
                                ))}
                                {media.length > 3 && <div className="w-[48px] h-[48px] rounded-full bg-black text-white flex items-center justify-center text-[11px] font-bold border-2 border-white shadow">+{media.length - 3}</div>}
                            </div>
                            <div>
                                <h3 className="font-bold text-[17px]">🖼️ Gallery</h3>
                                <p className="text-[13px] text-gray-500">📸 {images.length} Photos • 🎥 {videos.length} Videos • Is property ki sari pics / videos</p>
                            </div>
                        </div>
                        <button onClick={() => setShowGallery(!showGallery)} className="bg-black text-white px-6 py-3 rounded-full text-[13px] font-bold hover:bg-zinc-800 transition">
                            {showGallery ? 'Gallery Band Karo ↑' : 'Gallery Dekho →'}
                        </button>
                    </div>

                    {/* GALLERY GRID - BUTTON DABANE PE */}
                    {showGallery && media.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                            {media.map((m, idx) => (
                                <div key={m.id} onClick={() => openLightbox(idx)} className="h-[140px] sm:h-[160px] rounded-2xl overflow-hidden cursor-pointer relative group border-2 border-transparent hover:border-black transition">
                                    {m.type === 'video' ? (
                                        <>
                                            <video src={`/storage/${m.file_path}`} className="w-full h-full object-cover bg-black" muted />
                                            <span className="absolute inset-0 flex items-center justify-center"><span className="w-[46px] h-[46px] bg-white rounded-full flex items-center justify-center shadow-lg text-[16px]">▶</span></span>
                                        </>
                                    ) : (
                                        <img src={`/storage/${m.file_path}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                                    )}
                                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full">{idx + 1}/{media.length}</span>
                                    {m.is_cover == 1 && <span className="absolute top-2 left-2 bg-white text-[10px] px-2 py-0.5 rounded-full font-bold">Cover</span>}
                                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
                                </div>
                            ))}
                        </div>
                    )}
                    {showGallery && media.length === 0 && <p className="text-center text-gray-400 text-[13px] py-8">Is property ki koi photo / video nahi hai</p>}
                </div>

                {/* ===== 👇 SCREENSHOT WALI LIGHTBOX - FULL SCREEN GALLERY ===== */}
                {lightbox && (
                    <div className="fixed inset-0 z-[100] bg-black flex flex-col select-none">
                        {/* TOP BAR - Jaisa screenshot me hai */}
                        <div className="flex justify-between items-center px-4 py-3 text-white bg-black">
                            <span className="text-[13px] font-medium tracking-wide">{activeIndex + 1} / {media.length}</span>
                            <div className="flex items-center gap-4 text-[18px]">
                                <button onClick={() => setZoom(z => z === 1 ? 2 : 1)} title="Zoom" className="hover:opacity-70">⦿</button>
                                <button onClick={() => { const a = document.createElement('a'); a.href = `/storage/${media[activeIndex].file_path}`; a.download = ''; a.click(); }} title="Download" className="hover:opacity-70">⬇</button>
                                <button onClick={() => setZoom(z => Math.min(z + 0.5, 3))} title="Zoom In" className="hover:opacity-70">🔍+</button>
                                <button onClick={() => setZoom(z => Math.max(z - 0.5, 1))} title="Zoom Out" className="hover:opacity-70">🔍-</button>
                                <button onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }} title="Fullscreen" className="hover:opacity-70">⛶</button>
                                <button onClick={() => { const el = document.getElementById('share-link'); el.select(); document.execCommand('copy'); alert('Link copy ho gaya!'); }} title="Share" className="hover:opacity-70">↗</button>
                                <input id="share-link" value={window.location.href} className="hidden" readOnly />
                                <button onClick={() => setLightbox(false)} title="Close" className="text-[22px] hover:opacity-70 ml-1">✕</button>
                            </div>
                        </div>

                        {/* CENTER IMAGE - BARI WALI */}
                        <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-black px-[60px]" onClick={(e) => e.stopPropagation()}>
                            {/* LEFT ARROW */}
                            <button onClick={prev} className="absolute left-3 z-20 w-[44px] h-[44px] text-white text-[28px] hover:bg-white/10 rounded-full transition">←</button>
                            {/* RIGHT ARROW */}
                            <button onClick={next} className="absolute right-3 z-20 w-[44px] h-[44px] text-white text-[28px] hover:bg-white/10 rounded-full transition">→</button>

                            {media[activeIndex]?.type === 'video' ? (
                                <video key={media[activeIndex].id} src={`/storage/${media[activeIndex].file_path}`} controls autoPlay className="max-h-[calc(100vh-170px)] max-w-full object-contain" />
                            ) : (
                                <img src={`/storage/${media[activeIndex]?.file_path}`} className="max-h-[calc(100vh-170px)] max-w-full object-contain transition-transform duration-300" style={{ transform: `scale(${zoom})` }} onClick={() => setZoom(z => z === 1 ? 2 : 1)} />
                            )}

                            {/* Title neeche */}
                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur text-white text-[12px] px-4 py-1.5 rounded-full whitespace-nowrap">
                                {media[activeIndex]?.title || p.title} {media[activeIndex]?.type === 'video' ? '• 🎥 Video' : '• 📸 Photo'}
                            </div>
                        </div>

                        {/* BOTTOM THUMBNAILS PATTI - Jaisa screenshot me neeche hai */}
                        <div className="bg-black/90 py-2 px-2 overflow-x-auto flex gap-2 justify-start sm:justify-center scrollbar-thin">
                            {media.map((m, idx) => (
                                <div key={m.id} onClick={() => { setActiveIndex(idx); setZoom(1); }} className={`shrink-0 w-[80px] h-[60px] rounded-[4px] overflow-hidden cursor-pointer relative border-2 ${activeIndex === idx ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                                    {m.type === 'video' ? (
                                        <>
                                            <video src={`/storage/${m.file_path}`} className="w-full h-full object-cover bg-black" muted />
                                            <span className="absolute inset-0 flex items-center justify-center text-white text-[14px]">▶</span>
                                        </>
                                    ) : (
                                        <img src={`/storage/${m.file_path}`} className="w-full h-full object-cover" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ===== 👇 PROPERTY KI SARI DETAILS ===== */}
                <div className="grid lg:grid-cols-3 gap-5 mt-5 items-start">
                    <div className="lg:col-span-2 space-y-5">
                        {/* FEATURES */}
                        <div className="bg-white rounded-[24px] p-6 shadow-sm">
                            <h3 className="font-bold text-[16px] mb-4">✨ Features & Details</h3>
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 text-center">
                                {[
                                    ['🛏️', p.bedrooms || 0, 'Bedrooms'],
                                    ['🛁', p.bathrooms || 0, 'Bathrooms'],
                                    ['🍳', p.kitchens || 0, 'Kitchens'],
                                    ['🛋️', p.living_rooms || 0, 'Living Rooms'],
                                    ['🪑', p.drawing_rooms || 0, 'Drawing'],
                                    ['🍽️', p.dining_rooms || 0, 'Dining'],
                                    ['🏢', p.floors || 0, 'Floors'],
                                    ['🚗', p.parking_spaces || 0, 'Parking'],
                                    ['📐', `${p.area_size || 0} ${p.area_unit || ''}`, 'Area'],
                                    ['🏠', p.covered_area ? `${p.covered_area} sqft` : '-', 'Covered Area'],
                                    ['🏗️', p.construction_year || '-', 'Built Year'],
                                    ['🧭', p.facing || '-', 'Facing'],
                                ].map(([icon, val, label], i) => (
                                    <div key={i} className="bg-[#F8F8F8] rounded-2xl p-3">
                                        <span className="text-[20px] block">{icon}</span>
                                        <p className="font-bold text-[13px] mt-1 truncate">{val}</p>
                                        <p className="text-[11px] text-gray-400">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ABOUT */}
                        <div className="bg-white rounded-[24px] p-6 shadow-sm">
                            <h3 className="font-bold text-[16px]">About this property</h3>
                            <p className="text-[14px] text-gray-600 leading-relaxed mt-2">{p.description || 'Koi description nahi likhi gayi.'}</p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                <span className="bg-gray-100 px-3 py-1.5 rounded-full text-[12px]">✨ {p.furnishing_status || '-'}</span>
                                <span className="bg-gray-100 px-3 py-1.5 rounded-full text-[12px]">🏗️ {p.property_condition || '-'}</span>
                                <span className="bg-gray-100 px-3 py-1.5 rounded-full text-[12px]">🔑 {p.possession_status || '-'}</span>
                                <span className="bg-gray-100 px-3 py-1.5 rounded-full text-[12px]">📍 {p.location}, {p.city}</span>
                            </div>
                        </div>

                        {/* VIDEOS ALAG SE */}
                        {videos.length > 0 && (
                            <div className="bg-white rounded-[24px] p-6 shadow-sm">
                                <h3 className="font-bold text-[16px] mb-3">🎥 Property Tour Videos ({videos.length})</h3>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {videos.map((v) => (
                                        <div key={v.id} className="rounded-2xl overflow-hidden bg-black">
                                            <video src={`/storage/${v.file_path}`} controls className="w-full h-[210px]" />
                                            <p className="bg-white p-3 text-[13px] font-medium">{v.title || 'Property Video'}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* SELLER + INFO - STICKY */}
                    <div className="space-y-4 lg:sticky lg:top-5">
                        <div className="bg-black text-white rounded-[24px] p-6 shadow-xl">
                            <p className="text-[11px] text-white/60 tracking-wide">SELLER DETAILS</p>
                            <div className="flex items-center gap-3 mt-3">
                                <div className="w-[52px] h-[52px] bg-white text-black rounded-full flex items-center justify-center font-bold text-[20px]">{(p.seller?.full_name || 'S')[0]}</div>
                                <div>
                                    <p className="font-bold text-[16px] leading-tight">{p.seller?.full_name || 'Unknown'}</p>
                                    <p className="text-[12px] text-white/60">{p.seller?.seller_type || 'Individual'} • {p.seller?.city || p.city}</p>
                                </div>
                            </div>
                            <div className="bg-white/10 rounded-2xl p-3 mt-4 text-[13px] space-y-1.5">
                                <p>📞 {p.seller?.phone || '-'}</p>
                                <p>📧 {p.seller?.email || '-'}</p>
                                <p>💬 {p.seller?.whatsapp || p.seller?.phone || '-'}</p>
                            </div>
                            <a href={`https://wa.me/${(p.seller?.whatsapp || p.seller?.phone || '').replace(/[^0-9]/g, '')}`} target="_blank" className="block text-center bg-[#25D366] py-3.5 rounded-full font-bold text-[14px] mt-4">💬 WhatsApp Karo</a>
                            <a href={`tel:${p.seller?.phone}`} className="block text-center bg-white text-black py-3.5 rounded-full font-bold text-[14px] mt-2">📞 Call Karo</a>
                        </div>

                        <div className="bg-white rounded-[24px] p-5 shadow-sm text-[13px] space-y-2.5">
                            <h4 className="font-bold text-[14px]">Property Info</h4>
                            <div className="flex justify-between"><span className="text-gray-400">Property ID</span><b>#{p.id}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Type</span><b>{p.property_type}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Category</span><b>{p.category}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Listing</span><b>{p.listing_type}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Facing</span><b>{p.facing || '-'}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Block</span><b>{p.block || '-'}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Area</span><b>{p.area_size} {p.area_unit}</b></div>
                            <div className="flex justify-between"><span className="text-gray-400">Status</span><b>{p.status}</b></div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
} 