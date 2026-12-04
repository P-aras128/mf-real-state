import { Link, usePage } from '@inertiajs/react';

const properties = [
    { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800", price: "$4,999", beds: "3 Bed", baths: "2 Bath" },
    { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", price: "$4,999", beds: "3 Bed", baths: "2 Bath" },
    { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800", price: "$4,999", beds: "3 Bed", baths: "2 Bath" },
    { img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800", price: "$4,999", beds: "3 Bed", baths: "2 Bath" },
    { img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800", price: "$4,999", beds: "3 Bed", baths: "2 Bath" },
    { img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800", price: "$4,999", beds: "3 Bed", baths: "2 Bath" },
];

export default function Landing() {
    const user = usePage().props.auth?.user;

    return (
        <div className="min-h-screen bg-white text-black font-sans">
            {/* NAVBAR */}
            <nav className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
                <h1 className="text-xl font-black tracking-tight">⬢ BRIX</h1>
                <div className="hidden md:flex items-center gap-6 text-[13px] font-medium">
                    <Link href="/">Home</Link>
                    <Link href={route('properties')}>Properties</Link>
                    <a href="#about">About Us</a>
                    <a href="#contact">Contact Us</a>
                    {user ? (
                        <Link href={route('dashboard')} className="bg-black text-white px-4 py-2 rounded-full">Dashboard</Link>
                    ) : (
                        <>
                            <Link href={route('login')}>Login</Link>
                            <Link href={route('register')} className="bg-black text-white px-4 py-2 rounded-full">Register</Link>
                        </>
                    )}
                </div>
            </nav>

            {/* HERO - Buy Sell Rent */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-10 text-center">
                <h1 className="text-[64px] md:text-[110px] leading-[0.9] font-black tracking-tighter">Buy. Sell. Rent</h1>
                <p className="text-[13px] text-gray-600 mt-3">Discover your dream home with a trusted advisory partner.</p>
                <button className="bg-black text-white text-sm px-6 py-2.5 rounded-full mt-5 font-medium">Start your inquiry</button>
                <div className="mt-8 rounded-2xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600" className="w-full h-[380px] md:h-[520px] object-cover" />
                </div>
            </div>

            {/* TRUST + STATS */}
            <div id="about" className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid md:grid-cols-2 gap-10">
                <div>
                    <span className="text-2xl">✦</span>
                    <p className="text-lg md:text-xl leading-snug mt-2 font-medium">Built on trust and long-term relationships, we guide our clients through every stage of their <b>real estate journey.</b> <span className="text-gray-400">From first-time buyers to seasoned investors, we deliver results that matter.</span></p>
                    <button className="bg-black text-white text-xs px-5 py-2.5 rounded-full mt-6">More about us</button>
                </div>
                <div className="flex md:justify-end gap-10 md:gap-14 items-start">
                    <div><p className="text-4xl font-medium">98%</p><p className="text-[11px] text-gray-500 mt-1">Client Satisfaction Rate</p><p className="text-4xl font-medium mt-6">50+</p><p className="text-[11px] text-gray-500 mt-1">Prestigious Apartment<br/>Sold Monthly</p><p className="text-4xl font-medium mt-6">170+</p><p className="text-[11px] text-gray-500 mt-1">Exclusive Properties in<br/>Our Warsaw Portfolio</p></div>
                </div>
            </div>

            {/* BIG IMAGE */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-4">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600" className="w-full h-[420px] object-cover rounded-2xl" />
            </div>

            {/* WHY CHOOSE US */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
                <div className="flex justify-between items-end">
                    <div><p className="text-[11px] tracking-widest text-gray-500">Why Choose Us ——</p><h2 className="text-3xl md:text-4xl font-bold leading-tight mt-2">Your trusted partner<br/>in Real Estate</h2></div>
                    <p className="hidden md:block text-[11px] text-gray-500 max-w-[220px]">We believe that finding the right property should be a seamless and enjoyable experience.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-4 mt-8">
                    {[
                        { t: "TECHNOLOGY SOLUTIONS", d: "CUTTING-EDGE DIGITAL SOLUTIONS DESIGNED TO STREAMLINE OPERATIONS, IMPROVE EFFICIENCY, AND DRIVE INNOVATION ACROSS BUSINESS." },
                        { t: "LONG TERM FOCUS", d: "CUTTING-EDGE DIGITAL SOLUTIONS DESIGNED TO STREAMLINE OPERATIONS, IMPROVE EFFICIENCY, AND DRIVE INNOVATION ACROSS BUSINESS." },
                        { t: "QUALITY CRAFTSMANSHIP", d: "CUTTING-EDGE DIGITAL SOLUTIONS DESIGNED TO STREAMLINE OPERATIONS, IMPROVE EFFICIENCY, AND DRIVE INNOVATION ACROSS BUSINESS." },
                    ].map((c, i) => (
                        <div key={i} className="bg-gray-50 p-6 min-h-[180px] flex flex-col justify-between">
                            <div className="flex justify-between"><h3 className="font-bold text-sm leading-tight">{c.t}</h3><span className="text-2xl">◇</span></div>
                            <p className="text-[10px] text-gray-500 leading-relaxed mt-6">{c.d}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* PROPERTIES */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
                <div className="flex justify-between items-end">
                    <div><p className="text-[11px] text-gray-500">Our Properties</p><h2 className="text-3xl md:text-4xl font-bold leading-tight mt-1">Innovative Real<br/>Estate Developments</h2></div>
                    <p className="hidden md:block text-[11px] text-gray-500 max-w-[220px]">We take pride in creating exceptional properties that blend modern design, functionality, and comfort.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-5 mt-8">
                    {properties.map((p, i) => (
                        <div key={i}>
                            <img src={p.img} className="w-full h-[260px] object-cover rounded-lg" />
                            <p className="text-[13px] font-medium mt-3">123 Main St, Anytown, USA</p>
                            <div className="flex gap-2 mt-2">
                                <span className="text-[10px] border rounded-full px-2 py-1">{p.beds}, {p.baths}</span>
                                <span className="text-[10px] border rounded-full px-2 py-1">{p.price}</span>
                                <span className="text-[10px] border rounded-full px-2 py-1">For Sale</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-8"><button className="bg-black text-white text-xs px-5 py-2.5 rounded-full">See all Properties</button></div>
            </div>

            {/* OFFICE LEASING - BLACK SECTION */}
            <div className="bg-black text-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 flex flex-col md:flex-row justify-between gap-10">
                    <div className="flex gap-4 max-w-sm"><span className="border rounded-full w-6 h-6 flex items-center justify-center text-xs shrink-0">1</span><p className="text-[11px] text-white/70 leading-relaxed">BRIX helps companies secure the right office space — quickly and confidently. From site selection to long-term leases, we handle the search, negotiation, and paperwork so you can stay focused on growing your business.</p></div>
                    <h2 className="text-3xl md:text-4xl font-medium">Office Leasing</h2>
                </div>
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600" className="w-full h-[280px] object-cover opacity-80" />
            </div>

            <footer id="contact" className="text-center py-6 text-xs text-gray-400">© 2026 BRIX Real Estate - All Rights Reserved</footer>
        </div>
    );
} 