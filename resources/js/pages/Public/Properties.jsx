import { Head, Link, usePage } from '@inertiajs/react';

export default function Properties() {
    const { properties } = usePage().props;
    const user = usePage().props.auth?.user;

    return (
        <div className="min-h-screen bg-white text-black">
            <Head title="Properties" />
            <nav className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
                <Link href="/" className="text-xl font-black tracking-tight">BRIX</Link>
                <div className="flex items-center gap-4 text-sm">
                    <Link href="/">Home</Link>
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

            <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
                <h1 className="text-4xl font-black">Properties</h1>
                {properties.length === 0 ? (
                    <p className="mt-8 text-gray-500">No active properties are available.</p>
                ) : (
                    <div className="grid md:grid-cols-3 gap-6 mt-8">
                        {properties.map((property) => (
                            <article key={property.id} className="border rounded-2xl overflow-hidden">
                                {property.media?.[0] && (
                                    <img src={`/storage/${property.media[0].file_path}`} alt={property.title} className="h-56 w-full object-cover" />
                                )}
                                <div className="p-5">
                                    <h2 className="font-bold">{property.title}</h2>
                                    <p className="text-sm text-gray-500 mt-2">{property.city || property.location || 'Location unavailable'}</p>
                                    <p className="font-semibold mt-3">{property.currency} {Number(property.price).toLocaleString()}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
