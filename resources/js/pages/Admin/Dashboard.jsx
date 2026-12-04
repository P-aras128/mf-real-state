import AdminLayout from '@/Layouts/AdminLayout';
import { usePoll } from '@inertiajs/react';

export default function Dashboard({ stats }) {
    usePoll(30000, { only: ['stats'] });

    const cards = [
        { title: 'Total Properties', value: stats.properties.total, description: 'All property listings' },
        { title: 'Active Properties', value: stats.properties.active, description: 'Currently active listings' },
        { title: 'Total Sellers', value: stats.sellers.total, description: 'All registered sellers' },
        { title: 'Active Sellers', value: stats.sellers.active, description: 'Currently active sellers' },
    ];

    return (
        <AdminLayout title="Dashboard">
            <section aria-label="Property and seller statistics">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map((card) => (
                        <article key={card.title} className="rounded-2xl bg-white p-5">
                            <p className="text-[12px] text-gray-500">{card.title}</p>
                            <p className="mt-2 text-[26px] font-bold">{Number(card.value).toLocaleString()}</p>
                            <p className="mt-2 text-[11px] text-gray-400">{card.description}</p>
                        </article>
                    ))}
                </div>
                <p className="mt-4 text-[11px] text-gray-400">Counts refresh automatically every 30 seconds.</p>
            </section>
        </AdminLayout>
    );
} 