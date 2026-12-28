import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    Building2,
    Store,
    Users,
    MessageSquare,
    BarChart3,
    Search,
    Sparkles,
    LogOut,
    CalendarDays,
    ChevronDown,
    Plus,
    Download,
    Bell,
    Menu,
    X,
} from 'lucide-react';

const MENU = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Properties', href: '/admin/properties', icon: Building2 },
    { name: 'Sellers', href: '/admin/sellers', icon: Store },
    { name: 'Purchasers', href: '/admin/purchasers', icon: Users },
    { name: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare },
    { name: 'Reports', href: '/admin/reports', icon: BarChart3 },
];

function Sidebar({ user, visibleMenu, url, onNavigate }) {
    const initial = (user?.name || 'U').charAt(0).toUpperCase();

    return (
        <div className="flex h-full w-[240px] shrink-0 flex-col border-r border-gray-100 bg-white p-4">
            {/* Brand */}
            <div className="flex items-center gap-2.5 px-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                    <Building2 size={18} strokeWidth={2.2} />
                </div>
                <span className="text-[18px] font-extrabold tracking-tight">BRIX</span>
            </div>

            {/* Search */}
            <button
                type="button"
                className="mt-5 flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-[13px] text-gray-500 transition hover:bg-gray-100"
            >
                <Search size={15} />
                <span>Search anything</span>
                <kbd className="ml-auto rounded-md border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-gray-400">
                    ⌘K
                </kbd>
            </button>

            {/* Menu */}
            <nav className="mt-6 flex flex-col gap-1">
                {visibleMenu.map(({ name, href, icon: Icon }) => {
                    const active = url === href || url.startsWith(href + '/');
                    return (
                        <Link
                            key={name}
                            href={href}
                            onClick={onNavigate}
                            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
                                active
                                    ? 'bg-black text-white shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                            }`}
                        >
                            <Icon size={18} strokeWidth={active ? 2.3 : 1.9} />
                            {name}
                        </Link>
                    );
                })}
            </nav>

            {/* Upgrade card */}
            <div className="mt-auto rounded-2xl bg-[#FFF3D6] p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/70">
                    <Sparkles size={16} className="text-amber-600" />
                </div>
                <p className="mt-3 text-[13px] font-bold">Upgrade to Premium</p>
                <p className="mt-1 text-[11px] leading-relaxed text-gray-600">
                    Get all features and premium support.
                </p>
                <button className="mt-3 w-full rounded-xl bg-black px-3 py-2 text-[12px] font-medium text-white transition hover:bg-gray-800">
                    Upgrade plan
                </button>
            </div>

            {/* User */}
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-100 p-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[13px] font-semibold text-white">
                    {initial}
                </div>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-semibold leading-tight">{user?.name || 'User'}</p>
                    <p className="truncate text-[11px] capitalize text-gray-400">{user?.role || 'User'}</p>
                </div>
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    title="Log out"
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-black"
                >
                    <LogOut size={16} />
                </Link>
            </div>
        </div>
    );
}

export default function AdminLayout({ children, title = 'Dashboard' }) {
    const { url, props } = usePage();
    const user = props.auth?.user;
    const [open, setOpen] = useState(false);

    const visibleMenu =
        user?.role === 'admin' ? MENU : MENU.filter((item) => item.href === '/admin/dashboard');

    const pill =
        'flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-[12px] font-medium text-gray-700 transition hover:bg-gray-50';

    return (
        <div className="flex min-h-screen bg-[#F6F6F7] font-sans text-black">
            {/* Desktop sidebar */}
            <aside className="sticky top-0 hidden h-screen lg:block">
                <Sidebar user={user} visibleMenu={visibleMenu} url={url} />
            </aside>

            {/* Mobile drawer */}
            {open && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
                    <div className="relative h-full w-[240px]">
                        <Sidebar user={user} visibleMenu={visibleMenu} url={url} onNavigate={() => setOpen(false)} />
                    </div>
                </div>
            )}

            {/* Right side */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <button
                            className="rounded-xl border border-gray-200 bg-white p-2 lg:hidden"
                            onClick={() => setOpen((v) => !v)}
                            aria-label="Toggle menu"
                        >
                            {open ? <X size={18} /> : <Menu size={18} />}
                        </button>
                        <h1 className="text-[22px] font-bold tracking-tight">{title}</h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button className={pill}>
                            <CalendarDays size={14} />
                            Jan 1, 2026 – Feb 1, 2026
                            <ChevronDown size={14} className="text-gray-400" />
                        </button>
                        <button className={pill}>
                            Last 30 days
                            <ChevronDown size={14} className="text-gray-400" />
                        </button>
                        <button className={pill}>
                            <Plus size={14} />
                            Add widget
                        </button>
                        <button
                            className="rounded-xl border border-gray-200 bg-white p-2 text-gray-600 transition hover:bg-gray-50"
                            aria-label="Notifications"
                        >
                            <Bell size={16} />
                        </button>
                        <button className="flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-[12px] font-medium text-white transition hover:bg-gray-800">
                            <Download size={14} />
                            Export
                        </button>
                    </div>
                </header>

                <main className="px-4 pb-8 sm:px-6">{children}</main>
            </div>
        </div>
    );
} 