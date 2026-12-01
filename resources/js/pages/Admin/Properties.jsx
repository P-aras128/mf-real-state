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

export default function Properties({ properties, sellers }) {
    const [showForm, setShowForm] = useState(false);
    const [step, setStep] = useState(1);

    const [imagePreviews, setImagePreviews] = useState([]);
    const [videoPreviews, setVideoPreviews] = useState([]);

    const [activeType, setActiveType] = useState('All');
    const TYPES = ['All', 'House', 'Flat', 'Plot', 'Shop', 'Office', 'Commercial'];

    const [search, setSearch] = useState('');
    const [showFilter, setShowFilter] = useState(false);
    const [minArea, setMinArea] = useState('');
    const [maxArea, setMaxArea] = useState('');
    const [minCovered, setMinCovered] = useState('');
    const [maxCovered, setMaxCovered] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [listingFilter, setListingFilter] = useState('');

    const filtered = (properties || []).filter((p) => {
        if (activeType !== 'All' && (p.property_type || '').toLowerCase() !== activeType.toLowerCase()) return false;
        if (search.trim()) {
            const s = search.toLowerCase().trim();
            const hay = [
                p.title, p.location, p.area_name, p.city, p.province, p.block,
                p.street_address, p.property_type, p.category, p.listing_type,
                String(p.id), String(p.price), String(p.area_size), String(p.covered_area),
                p.seller?.full_name, p.seller?.name, p.seller?.phone, p.seller?.email, p.seller?.city,
            ].join(' ').toLowerCase();
            if (!hay.includes(s)) return false;
        }
        if (minArea !== '' && Number(p.area_size) < Number(minArea)) return false;
        if (maxArea !== '' && Number(p.area_size) > Number(maxArea)) return false;
        if (minCovered !== '' && Number(p.covered_area) < Number(minCovered)) return false;
        if (maxCovered !== '' && Number(p.covered_area) > Number(maxCovered)) return false;
        if (statusFilter && (p.status || '').toLowerCase() !== statusFilter.toLowerCase()) return false;
        if (listingFilter && (p.listing_type || '').toLowerCase() !== listingFilter.toLowerCase()) return false;
        return true;
    });

    const clearFilter = () => { setSearch(''); setMinArea(''); setMaxArea(''); setMinCovered(''); setMaxCovered(''); setStatusFilter(''); setListingFilter(''); setActiveType('All'); };

    const { data, setData, post, processing, reset, errors } = useForm({
        seller_full_name: '', seller_email: '', seller_phone: '', seller_whatsapp: '',
        seller_password: '', seller_type: 'individual', seller_cnic: '',
        seller_company_name: '', seller_office_address: '', seller_city: 'Hyderabad',
        title: '', description: '', property_type: 'House', category: 'Residential',
        listing_type: 'Sale', price: '', currency: 'PKR', province: 'Sindh', city: '',
        location: '', area_name: '', block: '', street_address: '',
        bedrooms: '', bathrooms: '', kitchens: '', living_rooms: '', drawing_rooms: '', dining_rooms: '',
        floors: '', floor_number: '', balconies: '', parking_spaces: '',
        area_size: '', area_unit: 'Marla', covered_area: '',
        furnishing_status: 'Unfurnished', construction_year: '', property_condition: 'Good',
        possession_status: 'Ready', facing: '', is_featured: 0, status: 'active',
        images: [], videos: [],
    });

    const openForm = () => { setStep(1); setShowForm(true); };

    // 👇👇 CHANGE - KHALI HO TO BHI SAVE HOGA - DEFAULT VALUES KE SATH 👇👇
    const submit = (e) => {
        e.preventDefault();
        post('/admin/properties-with-seller', {
            forceFormData: true,
            data: {
                ...data,
                seller_full_name: data.seller_full_name || 'Walk-in Seller',
                seller_email: data.seller_email || `seller${Date.now()}@gmail.com`,
                seller_phone: data.seller_phone || '03000000000',
                title: data.title || 'New Property',
                city: data.city || data.seller_city || 'Hyderabad',
                price: data.price || 0,
            },
            onSuccess: () => { setShowForm(false); setStep(1); reset(); setImagePreviews([]); setVideoPreviews([]); }
        });
    };
    // 👆👆 YAHAN TAK CHANGE HAI 👆👆

    return (
        <AdminLayout title="Properties">
            <style>{`
                @keyframes fadeSlide {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .row-anim { animation: fadeSlide 0.35s ease both; }
            `}</style>

            <div className="bg-white rounded-2xl p-5">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="font-bold text-[16px]">All Properties</h2>
                        <p className="text-[12px] text-gray-400">{filtered.length} / {properties.length} properties show ho rahi hain {search ? `• Search: "${search}"` : ''}</p>
                    </div>
                    <button onClick={openForm} className="bg-black text-white text-[12px] px-4 py-2 rounded-full">+ Add Property</button>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <div className="flex gap-2 flex-wrap flex-1">
                        {TYPES.map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setActiveType(t)}
                                className={`px-4 py-2 rounded-full text-[12px] font-medium border ${activeType === t ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-200 hover:border-black'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-full px-4 py-2 w-full sm:w-[280px]">
                        <span>🔍</span>
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search... Seller, Area, City, Title..."
                            className="bg-transparent outline-none text-[13px] flex-1 placeholder:text-gray-400"
                        />
                        {search && <button onClick={() => setSearch('')} className="text-gray-400">✕</button>}
                    </div>
                    <button onClick={() => setShowFilter(!showFilter)} className="border rounded-full px-4 py-2.5 text-[12px] font-medium">⚙️ Filter {showFilter ? '↑' : '↓'}</button>
                </div>

                {showFilter && (
                    <div className="bg-[#F9F9F9] rounded-2xl p-4 mb-4">
                        <p className="text-[12px] text-gray-500 mb-3">Try karo: <b>Ali</b> (seller) • <b>Johar Town / Latifabad</b> (area) • <b>Lahore</b> (city) • <b>123</b> (ID)</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div><span className="text-[11px] text-gray-400">Min Area</span><input type="number" value={minArea} onChange={(e) => setMinArea(e.target.value)} placeholder="e.g. 5" className="w-full bg-white border rounded-xl px-3 py-2 text-[13px] outline-none mt-1" /></div>
                            <div><span className="text-[11px] text-gray-400">Max Area</span><input type="number" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} placeholder="e.g. 10" className="w-full bg-white border rounded-xl px-3 py-2 text-[13px] outline-none mt-1" /></div>
                            <div><span className="text-[11px] text-gray-400">Min Covered Area</span><input type="number" value={minCovered} onChange={(e) => setMinCovered(e.target.value)} placeholder="e.g. 1000" className="w-full bg-white border rounded-xl px-3 py-2 text-[13px] outline-none mt-1" /></div>
                            <div><span className="text-[11px] text-gray-400">Max Covered Area</span><input type="number" value={maxCovered} onChange={(e) => setMaxCovered(e.target.value)} placeholder="e.g. 3000" className="w-full bg-white border rounded-xl px-3 py-2 text-[13px] outline-none mt-1" /></div>
                            <div><span className="text-[11px] text-gray-400">Status</span><select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full bg-white border rounded-xl px-3 py-2 text-[13px] outline-none mt-1"><option value="">All Status</option><option value="active">Active</option><option value="pending">Pending</option><option value="sold">Sold</option></select></div>
                            <div><span className="text-[11px] text-gray-400">Sale / Rent</span><select value={listingFilter} onChange={(e) => setListingFilter(e.target.value)} className="w-full bg-white border rounded-xl px-3 py-2 text-[13px] outline-none mt-1"><option value="">All</option><option value="Sale">Sale</option><option value="Rent">Rent</option></select></div>
                            <div className="col-span-2 flex gap-2 items-end"><button onClick={() => setShowFilter(false)} className="flex-1 bg-black text-white py-2.5 rounded-full text-[13px] font-bold">Filter Lagao</button><button onClick={clearFilter} className="flex-1 bg-white border py-2.5 rounded-full text-[13px]">Clear ✕</button></div>
                        </div>
                    </div>
                )}

                <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[900px]">
                    <thead><tr className="text-[11px] text-gray-400 border-b">
                        <th className="py-3 font-medium">PROPERTY</th>
                        <th className="py-3 font-medium">SELLER</th>
                        <th className="py-3 font-medium">CITY / LOCATION</th>
                        <th className="py-3 font-medium">TYPE</th>
                        <th className="py-3 font-medium">PRICE</th>
                        <th className="py-3 font-medium">BED / BATH</th>
                        <th className="py-3 font-medium">AREA</th>
                        <th className="py-3 font-medium">STATUS</th>
                    </tr></thead>
                    <tbody key={activeType + search}>
                        {filtered.length === 0 ? (
                            <tr><td colSpan="8" className="text-center py-10 text-gray-400 text-[13px]">Koi property nahi mili "{search}" ke liye. Clear dabao to sari aa jayengi.<br /><button onClick={clearFilter} className="mt-2 bg-black text-white px-4 py-2 rounded-full text-[12px]">Clear Filter ✕</button></td></tr>
                        ) : filtered.map((p, index) => (
                            <tr
                                key={p.id}
                                onClick={() => window.location.href = `/admin/properties/${p.id}`}
                                style={{ animationDelay: `${index * 0.05}s` }}
                                className="row-anim border-b text-[13px] hover:bg-gray-50 cursor-pointer"
                                title="Click karo - Puri detail dekho"
                            >
                                <td className="py-3"><p className="font-medium">{p.title}</p><p className="text-[11px] text-gray-400">{p.listing_type} • {p.category}</p></td>
                                <td className="py-3">{p.seller?.full_name || p.seller?.name || `#${p.seller_id}`}</td>
                                <td className="py-3 text-gray-500">{p.city}, {p.province}<p className="text-[11px]">{p.location} {p.area_name ? `- ${p.area_name}` : ''}</p></td>
                                <td className="py-3">{p.property_type}</td>
                                <td className="py-3 font-bold whitespace-nowrap">{p.currency || 'PKR'} {Number(p.price).toLocaleString()}</td>
                                <td className="py-3">{p.bedrooms || 0} Bed / {p.bathrooms || 0} Bath</td>
                                <td className="py-3 whitespace-nowrap">{p.area_size} {p.area_unit} {p.covered_area ? <span className="text-[11px] text-gray-400 block">Covered: {p.covered_area}</span> : ''}</td>
                                <td className="py-3"><span className={`px-2 py-1 rounded-full text-[11px] ${p.status === 'sold' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{p.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <form onSubmit={submit} className="bg-white rounded-2xl p-6 w-full max-w-[750px] max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="font-bold text-[18px]">{step === 1 ? 'Step 1: Pehle Seller Add Karo' : 'Step 2: Ab Property Add Karo'}</h2>
                            <button type="button" onClick={() => setShowForm(false)} className="text-xl">✕</button>
                        </div>
                        <div className="flex gap-2 mb-4">
                            <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-black' : 'bg-gray-200'}`}></div>
                            <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                        </div>
                        <p className="text-[12px] text-gray-400 mb-4">{step === 1 ? 'Seller ki details Sellers wale page pe show hongi - Khali bhi chalega' : `Seller: ${data.seller_full_name || 'Walk-in Seller'} | Ab sirf property ki details bharo - Khali bhi chalega`}</p>
                        {step === 1 && (
                            <div>
                                {/* 👇 CHANGE - Error wale p hataye - Ab rokega nahi */}
                                <p className="font-bold text-[13px] mb-2">Seller Details - Ye Sellers Table Me Jayengi (Sab Optional Hai)</p>
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    {/* 👇 CHANGE - Sab se required hata diya */}
                                    <Field label="Seller Full Name"><input placeholder="Ali Khan - Khali bhi chalega" value={data.seller_full_name} onChange={e => setData('seller_full_name', e.target.value)} className={input} /></Field>
                                    <Field label="Seller Email"><input type="email" placeholder="ali@gmail.com - Khali bhi chalega" value={data.seller_email} onChange={e => setData('seller_email', e.target.value)} className={input} /></Field>
                                    <Field label="Seller Phone"><input placeholder="03001234567 - Khali bhi chalega" value={data.seller_phone} onChange={e => setData('seller_phone', e.target.value)} className={input} /></Field>
                                    <Field label="Seller WhatsApp"><input placeholder="03001234567" value={data.seller_whatsapp} onChange={e => setData('seller_whatsapp', e.target.value)} className={input} /></Field>
                                    <Field label="Seller Password"><input type="password" placeholder="password" value={data.seller_password} onChange={e => setData('seller_password', e.target.value)} className={input} /></Field>
                                    <Field label="Seller Type"><select value={data.seller_type} onChange={e => setData('seller_type', e.target.value)} className={input}><option value="individual">Individual</option><option value="agency">Agency</option><option value="builder">Builder</option></select></Field>
                                    <Field label="Seller CNIC"><input placeholder="4130412345671" value={data.seller_cnic} onChange={e => setData('seller_cnic', e.target.value)} className={input} /></Field>
                                    <Field label="Company Name"><input placeholder="Ali Properties" value={data.seller_company_name} onChange={e => setData('seller_company_name', e.target.value)} className={input} /></Field>
                                    <Field label="Office Address"><input placeholder="Latifabad, Hyderabad" value={data.seller_office_address} onChange={e => setData('seller_office_address', e.target.value)} className={input} /></Field>
                                    <Field label="Seller City"><input placeholder="Hyderabad" value={data.seller_city} onChange={e => setData('seller_city', e.target.value)} className={input} /></Field>
                                </div>
                                {/* 👇👇 CHANGE - Next button - Ab khali ho to bhi aage jayega, koi alert nahi 👇👇 */}
                                <button type="button" onClick={() => setStep(2)} className="w-full bg-black text-white py-3 rounded-full text-[13px] font-medium">Next → Property Details Bharo (Khali Bhi Chalega)</button>
                            </div>
                        )}
                        {step === 2 && (
                            <div>
                                {errors.images && <p className="text-red-500 text-[12px] mb-2">Image me masla hai - 5MB se chhoti image lagao</p>}
                                {errors.videos && <p className="text-red-500 text-[12px] mb-2">Video me masla hai - MP4, 50MB tak lagao</p>}
                                <div className="mb-3 p-3 bg-green-50 rounded-xl text-[12px]">
                                    ✅ Seller Done: <b>{data.seller_full_name || 'Walk-in Seller'}</b> ({data.seller_email || 'Auto Email ban jayega'}) - Ye Sellers page pe show hoga
                                </div>
                                <p className="font-bold text-[13px] mb-2">Property Details - Ye Properties Table Me Jayengi (Sab Optional Hai)</p>
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    {/* 👇 CHANGE - Sab se required hata diya */}
                                    <Field label="Title"><input placeholder="4 Marla House - Khali bhi chalega" value={data.title} onChange={e => setData('title', e.target.value)} className={input} /></Field>
                                    <Field label="Price"><input type="number" placeholder="5000000 - Khali bhi chalega" value={data.price} onChange={e => setData('price', e.target.value)} className={input} /></Field>
                                    <div className="col-span-2"><Field label="Description"><textarea placeholder="Description..." value={data.description} onChange={e => setData('description', e.target.value)} className={input + " h-[70px]"} /></Field></div>
                                    <Field label="Property Type"><select value={data.property_type} onChange={e => setData('property_type', e.target.value)} className={input}><option>House</option><option>Flat</option><option>Plot</option><option>Shop</option><option>Office</option><option>Commercial</option></select></Field>
                                    <Field label="Category"><select value={data.category} onChange={e => setData('category', e.target.value)} className={input}><option>Residential</option><option>Commercial</option></select></Field>
                                    <Field label="Listing Type"><select value={data.listing_type} onChange={e => setData('listing_type', e.target.value)} className={input}><option>Sale</option><option>Rent</option></select></Field>
                                    <Field label="Currency"><select value={data.currency} onChange={e => setData('currency', e.target.value)} className={input}><option>PKR</option><option>USD</option></select></Field>
                                    <Field label="Status"><select value={data.status} onChange={e => setData('status', e.target.value)} className={input}><option value="active">Active</option><option value="pending">Pending</option><option value="sold">Sold</option></select></Field>
                                </div>
                                <p className="font-bold text-[13px] mb-2">Location</p>
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <Field label="Province"><input placeholder="Sindh" value={data.province} onChange={e => setData('province', e.target.value)} className={input} /></Field>
                                    <Field label="City"><input placeholder="Hyderabad - Khali bhi chalega" value={data.city} onChange={e => setData('city', e.target.value)} className={input} /></Field>
                                    <Field label="Location"><input placeholder="Latifabad" value={data.location} onChange={e => setData('location', e.target.value)} className={input} /></Field>
                                    <Field label="Area Name"><input placeholder="Unit 6" value={data.area_name} onChange={e => setData('area_name', e.target.value)} className={input} /></Field>
                                    <Field label="Block"><input placeholder="Block A" value={data.block} onChange={e => setData('block', e.target.value)} className={input} /></Field>
                                    <Field label="Street Address"><input placeholder="House # 123, Street 4" value={data.street_address} onChange={e => setData('street_address', e.target.value)} className={input} /></Field>
                                </div>
                                <p className="font-bold text-[13px] mb-2">Rooms & Details</p>
                                <div className="grid grid-cols-3 gap-3 mb-4">
                                    <Field label="Bedrooms"><input type="number" value={data.bedrooms} onChange={e => setData('bedrooms', e.target.value)} className={input} /></Field>
                                    <Field label="Bathrooms"><input type="number" value={data.bathrooms} onChange={e => setData('bathrooms', e.target.value)} className={input} /></Field>
                                    <Field label="Kitchens"><input type="number" value={data.kitchens} onChange={e => setData('kitchens', e.target.value)} className={input} /></Field>
                                    <Field label="Living Rooms"><input type="number" value={data.living_rooms} onChange={e => setData('living_rooms', e.target.value)} className={input} /></Field>
                                    <Field label="Drawing Rooms"><input type="number" value={data.drawing_rooms} onChange={e => setData('drawing_rooms', e.target.value)} className={input} /></Field>
                                    <Field label="Dining Rooms"><input type="number" value={data.dining_rooms} onChange={e => setData('dining_rooms', e.target.value)} className={input} /></Field>
                                    <Field label="Floors"><input type="number" value={data.floors} onChange={e => setData('floors', e.target.value)} className={input} /></Field>
                                    <Field label="Floor Number"><input type="number" value={data.floor_number} onChange={e => setData('floor_number', e.target.value)} className={input} /></Field>
                                    <Field label="Balconies"><input type="number" value={data.balconies} onChange={e => setData('balconies', e.target.value)} className={input} /></Field>
                                    <Field label="Parking Spaces"><input type="number" value={data.parking_spaces} onChange={e => setData('parking_spaces', e.target.value)} className={input} /></Field>
                                    <Field label="Area Size"><input type="number" placeholder="4" value={data.area_size} onChange={e => setData('area_size', e.target.value)} className={input} /></Field>
                                    <Field label="Area Unit"><select value={data.area_unit} onChange={e => setData('area_unit', e.target.value)} className={input}><option>Marla</option><option>Kanal</option><option>Sq Ft</option><option>Sq Yard</option><option>Acre</option></select></Field>
                                    <Field label="Covered Area"><input type="number" placeholder="2000" value={data.covered_area} onChange={e => setData('covered_area', e.target.value)} className={input} /></Field>
                                    <Field label="Furnishing"><select value={data.furnishing_status} onChange={e => setData('furnishing_status', e.target.value)} className={input}><option>Unfurnished</option><option>Furnished</option><option>Semi Furnished</option></select></Field>
                                    <Field label="Date of Construction - Year / Month"><input type="month" value={data.construction_year} onChange={e => setData('construction_year', e.target.value)} className={input} /></Field>
                                    <Field label="Condition"><select value={data.property_condition} onChange={e => setData('property_condition', e.target.value)} className={input}><option>New</option><option>Good</option><option>Old</option><option>Under Construction</option></select></Field>
                                    <Field label="Possession"><select value={data.possession_status} onChange={e => setData('possession_status', e.target.value)} className={input}><option>Ready</option><option>On Installment</option><option>After 6 Months</option></select></Field>
                                    <Field label="Facing"><input placeholder="North / South" value={data.facing} onChange={e => setData('facing', e.target.value)} className={input} /></Field>
                                    <Field label="Featured?"><select value={data.is_featured} onChange={e => setData('is_featured', e.target.value)} className={input}><option value={0}>No</option><option value={1}>Yes</option></select></Field>
                                </div>

                                <p className="font-bold text-[13px] mb-2">📸 Property Photos & 🎥 Videos</p>
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="border-2 border-dashed rounded-xl p-4 text-center">
                                        <p className="text-[13px] font-medium">📸 Photos Select Karo</p>
                                        <p className="text-[11px] text-gray-400 mb-2">Jitni marzi - Pehli photo Cover banegi</p>
                                        <input
                                            type="file" multiple accept="image/*"
                                            onChange={(e) => {
                                                const files = Array.from(e.target.files);
                                                setData('images', files);
                                                setImagePreviews(files.map(f => URL.createObjectURL(f)));
                                            }}
                                            className="text-[12px] w-full"
                                        />
                                        <div className="flex flex-wrap gap-2 mt-2 justify-center">
                                            {imagePreviews.map((src, i) => (
                                                <div key={i} className="relative">
                                                    <img src={src} className="w-[60px] h-[60px] object-cover rounded-lg" />
                                                    {i === 0 && <span className="absolute -top-1 -left-1 bg-black text-white text-[9px] px-1.5 py-0.5 rounded-full">Cover</span>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="border-2 border-dashed rounded-xl p-4 text-center">
                                        <p className="text-[13px] font-medium">🎥 Videos Select Karo</p>
                                        <p className="text-[11px] text-gray-400 mb-2">MP4 - Tour / Drone View</p>
                                        <input
                                            type="file" multiple accept="video/*"
                                            onChange={(e) => {
                                                const files = Array.from(e.target.files);
                                                setData('videos', files);
                                                setVideoPreviews(files.map(f => URL.createObjectURL(f)));
                                            }}
                                            className="text-[12px] w-full"
                                        />
                                        <div className="flex flex-wrap gap-2 mt-2 justify-center">
                                            {videoPreviews.map((src, i) => (
                                                <video key={i} src={src} className="w-[80px] h-[60px] object-cover rounded-lg bg-black" muted />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setStep(1)} className="flex-1 border py-3 rounded-full text-[13px] font-medium">← Back - Seller Edit Karo</button>
                                    <button disabled={processing} className="flex-[2] bg-black text-white py-3 rounded-full text-[13px] font-medium">{processing ? 'Saving...' : 'Save - Khali Bhi Save Ho Jayega ✅'}</button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            )}
        </AdminLayout>
    );
} 