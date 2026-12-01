import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ children, title = "Dashboard" }) {
    const { url, props } = usePage();
    const user = props.auth?.user;

    const menu = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: '▦' },
        { name: 'Properties', href: '/admin/properties', icon: '⌂' },
        { name: 'Sellers', href: '/admin/sellers', icon: '◯' },
        { name: 'Users', href: '/admin/users', icon: '○' },
        { name: 'Inquiries', href: '/admin/inquiries', icon: '✉' },
        { name: 'Reports', href: '/admin/reports', icon: '▭' },
    ];

    return (
        <div className="flex min-h-screen bg-[#F8F8F8] font-sans text-black">
            {/* LEFT SIDEBAR - Shopeers jesa */}
            <div className="w-[230px] bg-white shrink-0 flex flex-col p-4 border-r border-gray-100">
                <div className="flex items-center gap-2 px-2">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-black">⬢</div>
                    <span className="font-black text-[18px] tracking-tight">BRIX</span>
                </div>

                <div className="mt-5 bg-gray-100 rounded-full px-3 py-2 flex items-center gap-2 text-[12px] text-gray-500">
                    <span>🔍</span> Search anything
                    <span className="ml-auto bg-white px-1.5 rounded text-[10px]">⌘K</span>
                </div>

                <div className="mt-6 flex flex-col gap-1">
                    {menu.map((m) => (
                        <Link key={m.name} href={m.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-full text-[13px] font-medium ${url === m.href ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                            <span>{m.icon}</span> {m.name}
                        </Link>
                    ))}
                </div>

                <div className="mt-auto bg-[#FFF3D6] rounded-2xl p-4">
                    <p className="text-[13px] font-bold">Upgrade to Premium!</p>
                    <p className="text-[11px] text-gray-500 mt-1">Get all features and premium support.</p>
                    <button className="bg-black text-white text-[11px] px-3 py-2 rounded-full mt-3 w-full">Upgrade premium</button>
                </div>

                <div className="mt-4 flex items-center gap-2 px-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-[12px]">A</div>
                    <div><p className="text-[12px] font-bold leading-none">{user?.name || 'Admin'}</p><p className="text-[10px] text-gray-400">Admin</p></div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* TOP HEADER */}
                <div className="flex items-center justify-between px-6 py-4 bg-[#F8F8F8]">
                    <h1 className="text-[22px] font-bold">{title}</h1>
                    <div className="flex items-center gap-2">
                        <button className="bg-white border rounded-full px-3 py-2 text-[12px]">Jan 1, 2026 - Feb 1, 2026 ▼</button>
                        <button className="bg-white border rounded-full px-3 py-2 text-[12px]">Last 30 days ▼</button>
                        <button className="bg-white border rounded-full px-3 py-2 text-[12px]">+ Add widget</button>
                        <button className="bg-black text-white rounded-full px-4 py-2 text-[12px]">Export</button>
                    </div>
                </div>
                <div className="px-6 pb-6">{children}</div>
            </div>
        </div>
    );
} 