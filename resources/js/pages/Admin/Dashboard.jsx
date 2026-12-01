import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard() {
    const cards = [
        { t: 'Page Views', v: '16,431', up: '+0.8%' },
        { t: 'Visitors', v: '6,225', up: '+1.4%' },
        { t: 'Clicks', v: '2,832', up: '+0.8%' },
        { t: 'Orders', v: '1,224', up: '+1.4%' },
    ];

    return (
        <AdminLayout title="Dashboard">
            {/* 4 CARDS */}
            <div className="grid grid-cols-4 gap-4">
                {cards.map((c) => (
                    <div key={c.t} className="bg-white rounded-2xl p-5">
                        <p className="text-[12px] text-gray-500">{c.t}</p>
                        <div className="flex items-end justify-between mt-2">
                            <h2 className="text-[26px] font-bold">{c.v}</h2>
                            <span className="text-[11px] bg-green-100 text-green-700 px-2 py-1 rounded-full">{c.up}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-2">vs. previous period</p>
                    </div>
                ))}
            </div>

            {/* BOTTOM */}
            <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="col-span-2 bg-white rounded-2xl p-5">
                    <div className="flex justify-between"><h3 className="font-bold">Total Profit</h3><span className="text-[11px] text-gray-400">Jan 2026</span></div>
                    <h2 className="text-[28px] font-bold mt-2">$446.7K <span className="text-[12px] text-green-600 font-medium">↗ 28.5% vs last month</span></h2>
                    <div className="flex items-end gap-2 h-[120px] mt-4">
                        {[40, 65, 45, 80, 55, 90, 70, 100, 60, 85, 50, 75].map((h, i) => (
                            <div key={i} className="flex-1 bg-black rounded-t" style={{ height: `${h}%`, opacity: 0.15 + (i * 0.06) }}></div>
                        ))}
                    </div>
                </div>
                <div className="bg-white rounded-2xl p-5">
                    <h3 className="font-bold">Most Day Active</h3>
                    <p className="text-[11px] text-gray-400 mt-1">Total orders 5,842</p>
                    <div className="mt-4 space-y-3">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => (
                            <div key={d} className="flex items-center gap-2 text-[11px]"><span className="w-8">{d}</span><div className="flex-1 bg-gray-100 rounded-full h-2"><div className="bg-black h-2 rounded-full" style={{ width: `${30 + i * 9}%` }}></div></div></div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
} 