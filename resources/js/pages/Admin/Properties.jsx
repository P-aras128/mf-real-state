import AdminLayout from "@/Layouts/AdminLayout";
import { useForm } from "@inertiajs/react";
import { useMemo, useState } from "react";

/* ---------- Icons (inline SVG, no extra package needed) ---------- */
const ICON_PATHS = {
    house: (
        <>
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
            <path d="M10 21v-6h4v6" />
        </>
    ),
    bungalow: (
        <>
            <path d="M2 12 12 4l10 8" />
            <path d="M5 10v10h14V10" />
            <path d="M9 20v-5h6v5" />
            <path d="M16 6V4h2v3" />
        </>
    ),
    flat: (
        <>
            <rect x="5" y="3" width="14" height="18" rx="2" />
            <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
        </>
    ),
    plot: (
        <>
            <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" />
            <path d="M9 4v14M15 6v14" />
        </>
    ),
    shop: (
        <>
            <path d="M4 9l1.5-5h13L20 9" />
            <path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
            <path d="M5 12v8h14v-8" />
        </>
    ),
    office: (
        <>
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </>
    ),
    commercial: (
        <>
            <path d="M3 21h18" />
            <path d="M5 21V8l7-4 7 4v13" />
            <path d="M9 21v-5h6v5M9 11h6" />
        </>
    ),
    all: (
        <>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </>
    ),
    search: (
        <>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </>
    ),
    filter: (
        <>
            <path d="M3 5h18M6 12h12M10 19h4" />
        </>
    ),
    plus: (
        <>
            <path d="M12 5v14M5 12h14" />
        </>
    ),
    back: (
        <>
            <path d="M19 12H5M12 19l-7-7 7-7" />
        </>
    ),
    close: (
        <>
            <path d="M18 6 6 18M6 6l12 12" />
        </>
    ),
    image: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="9" cy="9" r="1.5" />
            <path d="m21 15-5-5L5 21" />
        </>
    ),
    video: (
        <>
            <rect x="2" y="6" width="14" height="12" rx="2" />
            <path d="m22 8-6 4 6 4z" />
        </>
    ),
    user: (
        <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
        </>
    ),
    pin: (
        <>
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.5" />
        </>
    ),
    chevron: (
        <>
            <path d="m9 6 6 6-6 6" />
        </>
    ),
};

function Icon({ name, className = "w-5 h-5" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {ICON_PATHS[name] || ICON_PATHS.house}
        </svg>
    );
}

/* ---------- Type -> icon + color (static classes so Tailwind keeps them) ---------- */
const TYPE_STYLES = {
    house: {
        icon: "house",
        tile: "bg-emerald-50 text-emerald-600",
        ring: "hover:border-emerald-300",
        bar: "bg-emerald-500",
    },
    bungalow: {
        icon: "bungalow",
        tile: "bg-orange-50 text-orange-600",
        ring: "hover:border-orange-300",
        bar: "bg-orange-500",
    },
    flat: {
        icon: "flat",
        tile: "bg-sky-50 text-sky-600",
        ring: "hover:border-sky-300",
        bar: "bg-sky-500",
    },
    plot: {
        icon: "plot",
        tile: "bg-amber-50 text-amber-600",
        ring: "hover:border-amber-300",
        bar: "bg-amber-500",
    },
    shop: {
        icon: "shop",
        tile: "bg-rose-50 text-rose-600",
        ring: "hover:border-rose-300",
        bar: "bg-rose-500",
    },
    office: {
        icon: "office",
        tile: "bg-violet-50 text-violet-600",
        ring: "hover:border-violet-300",
        bar: "bg-violet-500",
    },
    commercial: {
        icon: "commercial",
        tile: "bg-slate-100 text-slate-700",
        ring: "hover:border-slate-400",
        bar: "bg-slate-600",
    },
};
const FALLBACK_STYLE = {
    icon: "house",
    tile: "bg-zinc-100 text-zinc-600",
    ring: "hover:border-zinc-400",
    bar: "bg-zinc-500",
};
const styleFor = (key) => TYPE_STYLES[key] || FALLBACK_STYLE;

const STATUS_STYLES = {
    active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    sold: "bg-red-50 text-red-700 ring-red-200",
};

/* ---------- Small helpers ---------- */
function Field({ label, children }) {
    return (
        <div>
            <span className="text-[11px] text-gray-500 font-medium mb-1 block">
                {label}
            </span>
            {children}
        </div>
    );
}

const input =
    "border border-gray-200 rounded-xl px-3 py-2 text-[13px] w-full outline-none bg-white focus:border-black focus:ring-2 focus:ring-black/5 transition";
const filterInput =
    "w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-[13px] outline-none mt-1 focus:border-black";

const typeKey = (t) =>
    String(t || "")
        .trim()
        .toLowerCase();
const typeLabel = (t) => {
    const s = String(t || "").trim();
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "Other";
};

export default function Properties({ properties = [], sellers }) {
    /* null = show type cards, 'all' = every property, otherwise a type key like 'flat' */
    const [activeType, setActiveType] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [step, setStep] = useState(1);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [videoPreviews, setVideoPreviews] = useState([]);

    const [search, setSearch] = useState("");
    const [showFilter, setShowFilter] = useState(false);
    const [minArea, setMinArea] = useState("");
    const [maxArea, setMaxArea] = useState("");
    const [minCovered, setMinCovered] = useState("");
    const [maxCovered, setMaxCovered] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [listingFilter, setListingFilter] = useState("");

    /* ---- Types built dynamically from the properties table ---- */
    const typeCards = useMemo(() => {
        const map = new Map();
        (properties || []).forEach((p) => {
            const key = typeKey(p.property_type) || "other";
            if (!map.has(key))
                map.set(key, {
                    key,
                    label: typeLabel(p.property_type),
                    count: 0,
                    sale: 0,
                    rent: 0,
                    active: 0,
                });
            const entry = map.get(key);
            entry.count += 1;
            if ((p.listing_type || "").toLowerCase() === "sale")
                entry.sale += 1;
            if ((p.listing_type || "").toLowerCase() === "rent")
                entry.rent += 1;
            if ((p.status || "").toLowerCase() === "active") entry.active += 1;
        });
        return Array.from(map.values()).sort((a, b) => b.count - a.count);
    }, [properties]);

    const activeLabel =
        activeType === "all"
            ? "All Properties"
            : typeCards.find((t) => t.key === activeType)?.label ||
              typeLabel(activeType);

    /* ---- Filtering ---- */
    const filtered = (properties || []).filter((p) => {
        if (
            activeType &&
            activeType !== "all" &&
            (typeKey(p.property_type) || "other") !== activeType
        )
            return false;
        if (search.trim()) {
            const s = search.toLowerCase().trim();
            const hay = [
                p.title,
                p.location,
                p.area_name,
                p.city,
                p.province,
                p.block,
                p.street_address,
                p.property_type,
                p.category,
                p.listing_type,
                String(p.id),
                String(p.price),
                String(p.area_size),
                String(p.covered_area),
                p.seller?.full_name,
                p.seller?.name,
                p.seller?.phone,
                p.seller?.email,
                p.seller?.city,
            ]
                .join(" ")
                .toLowerCase();
            if (!hay.includes(s)) return false;
        }
        if (minArea !== "" && Number(p.area_size) < Number(minArea))
            return false;
        if (maxArea !== "" && Number(p.area_size) > Number(maxArea))
            return false;
        if (minCovered !== "" && Number(p.covered_area) < Number(minCovered))
            return false;
        if (maxCovered !== "" && Number(p.covered_area) > Number(maxCovered))
            return false;
        if (
            statusFilter &&
            (p.status || "").toLowerCase() !== statusFilter.toLowerCase()
        )
            return false;
        if (
            listingFilter &&
            (p.listing_type || "").toLowerCase() !== listingFilter.toLowerCase()
        )
            return false;
        return true;
    });

    const clearFilter = () => {
        setSearch("");
        setMinArea("");
        setMaxArea("");
        setMinCovered("");
        setMaxCovered("");
        setStatusFilter("");
        setListingFilter("");
    };

    const openType = (key) => {
        clearFilter();
        setShowFilter(false);
        setActiveType(key);
    };
    const goBack = () => {
        clearFilter();
        setShowFilter(false);
        setActiveType(null);
    };

    /* ---- Form ---- */
    const { data, setData, post, processing, reset, errors } = useForm({
        seller_full_name: "",
        seller_email: "",
        seller_phone: "",
        seller_whatsapp: "",
        seller_password: "",
        seller_type: "individual",
        seller_cnic: "",
        seller_company_name: "",
        seller_office_address: "",
        seller_city: "Hyderabad",
        title: "",
        description: "",
        property_type: "House",
        category: "Residential",
        listing_type: "Sale",
        price: "",
        currency: "PKR",
        province: "Sindh",
        city: "",
        location: "",
        area_name: "",
        block: "",
        street_address: "",
        bedrooms: "",
        bathrooms: "",
        kitchens: "",
        living_rooms: "",
        drawing_rooms: "",
        dining_rooms: "",
        floors: "",
        floor_number: "",
        balconies: "",
        parking_spaces: "",
        area_size: "",
        area_unit: "Marla",
        covered_area: "",
        furnishing_status: "Unfurnished",
        construction_year: "",
        property_condition: "Good",
        possession_status: "Ready",
        facing: "",
        is_featured: 0,
        status: "active",
        images: [],
        videos: [],
    });

    const openForm = () => {
        setStep(1);
        // If we are inside a type (e.g. Flat), pre-select that type in the form
        if (activeType && activeType !== "all") {
            const match = typeCards.find((t) => t.key === activeType);
            if (match) setData("property_type", match.label);
        }
        setShowForm(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post("/admin/properties-with-seller", {
            forceFormData: true,
            data: {
                ...data,
                seller_full_name: data.seller_full_name || "Walk-in Seller",
                seller_email:
                    data.seller_email || `seller${Date.now()}@gmail.com`,
                seller_phone: data.seller_phone || "03000000000",
                title: data.title || "New Property",
                city: data.city || data.seller_city || "Hyderabad",
                price: data.price || 0,
            },
            onSuccess: () => {
                setShowForm(false);
                setStep(1);
                reset();
                setImagePreviews([]);
                setVideoPreviews([]);
            },
        });
    };

    const totalActive = (properties || []).filter(
        (p) => (p.status || "").toLowerCase() === "active",
    ).length;

    return (
        <AdminLayout title="Properties">
            <style>{`
                @keyframes cardIn {
                    from { opacity: 0; transform: translateY(14px) scale(.98); }
                    to { opacity: 1; transform: none; }
                }
                .card-in { animation: cardIn .45s cubic-bezier(.2,.7,.2,1) both; }
                @keyframes fadeSlide {
                    from { opacity: 0; transform: translateY(6px); }
                    to { opacity: 1; transform: none; }
                }
                .row-anim { animation: fadeSlide .3s ease both; }
                @media (prefers-reduced-motion: reduce) {
                    .card-in, .row-anim { animation: none; }
                }
            `}</style>

            {/* =====================  VIEW 1 : TYPE CARDS  ===================== */}
            {activeType === null && (
                <div className="bg-white rounded-3xl border border-gray-100 px-5 py-10 sm:px-10 sm:py-14 min-h-[70vh] flex flex-col items-center">
                    <div className="text-center max-w-[560px] mb-10">
                        <h2 className="font-bold text-[26px] sm:text-[30px] tracking-tight text-gray-900">
                            What are you looking for?
                        </h2>
                        <p className="text-[14px] text-gray-500 mt-2">
                            Pick a property type to see its listings.{" "}
                            {properties.length} properties in total,{" "}
                            {totalActive} active.
                        </p>
                    </div>

                    {typeCards.length === 0 ? (
                        <div className="text-center py-10">
                            <div className="w-16 h-16 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-4">
                                <Icon name="house" className="w-8 h-8" />
                            </div>
                            <p className="text-[14px] text-gray-500 mb-4">
                                No properties yet. Add your first one to get
                                started.
                            </p>
                            <button
                                onClick={openForm}
                                className="bg-black text-white text-[13px] px-5 py-2.5 rounded-full inline-flex items-center gap-2"
                            >
                                <Icon name="plus" className="w-4 h-4" /> Add
                                property
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 w-full max-w-[920px]">
                            {typeCards.map((t, i) => {
                                const st = styleFor(t.key);
                                return (
                                    <button
                                        key={t.key}
                                        type="button"
                                        onClick={() => openType(t.key)}
                                        style={{
                                            animationDelay: `${i * 60}ms`,
                                        }}
                                        className={`card-in group text-left bg-white border border-gray-200 ${st.ring} rounded-3xl p-5 sm:p-6 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-black`}
                                    >
                                        <div
                                            className={`w-14 h-14 rounded-2xl ${st.tile} flex items-center justify-center mb-5 transition-transform group-hover:scale-105`}
                                        >
                                            <Icon
                                                name={st.icon}
                                                className="w-7 h-7"
                                            />
                                        </div>
                                        <div className="flex items-end justify-between gap-2">
                                            <div>
                                                <p className="font-bold text-[17px] text-gray-900">
                                                    {t.label}
                                                </p>
                                                <p className="text-[12px] text-gray-500 mt-0.5">
                                                    {t.count}{" "}
                                                    {t.count === 1
                                                        ? "property"
                                                        : "properties"}
                                                </p>
                                            </div>
                                            <span className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center transition group-hover:bg-black group-hover:text-white">
                                                <Icon
                                                    name="chevron"
                                                    className="w-4 h-4"
                                                />
                                            </span>
                                        </div>
                                        <div className="flex gap-2 mt-4 text-[11px]">
                                            <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                                                {t.sale} Sale
                                            </span>
                                            <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                                                {t.rent} Rent
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    <div className="flex flex-wrap justify-center gap-3 mt-10">
                        <button
                            onClick={() => openType("all")}
                            className="border border-gray-200 hover:border-black text-[13px] font-medium px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition"
                        >
                            <Icon name="all" className="w-4 h-4" /> View all
                            properties
                        </button>
                        <button
                            onClick={openForm}
                            className="bg-black text-white text-[13px] font-medium px-5 py-2.5 rounded-full inline-flex items-center gap-2 hover:bg-gray-800 transition"
                        >
                            <Icon name="plus" className="w-4 h-4" /> Add
                            property
                        </button>
                    </div>
                </div>
            )}

            {/* =====================  VIEW 2 : LISTING OF ONE TYPE  ===================== */}
            {activeType !== null && (
                <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6">
                    {/* Header */}
                    <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={goBack}
                                className="w-10 h-10 rounded-full border border-gray-200 hover:border-black flex items-center justify-center transition"
                                title="Back to types"
                                aria-label="Back to types"
                            >
                                <Icon name="back" className="w-4 h-4" />
                            </button>
                            <div
                                className={`w-11 h-11 rounded-2xl flex items-center justify-center ${styleFor(activeType).tile}`}
                            >
                                <Icon
                                    name={
                                        activeType === "all"
                                            ? "all"
                                            : styleFor(activeType).icon
                                    }
                                    className="w-5 h-5"
                                />
                            </div>
                            <div>
                                <h2 className="font-bold text-[18px] leading-tight text-gray-900">
                                    {activeLabel}
                                </h2>
                                <p className="text-[12px] text-gray-400">
                                    Showing {filtered.length} of{" "}
                                    {activeType === "all"
                                        ? properties.length
                                        : typeCards.find(
                                              (t) => t.key === activeType,
                                          )?.count || 0}
                                    {search ? ` for "${search}"` : ""}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={openForm}
                            className="bg-black text-white text-[12px] font-medium px-4 py-2.5 rounded-full inline-flex items-center gap-2 hover:bg-gray-800 transition"
                        >
                            <Icon name="plus" className="w-4 h-4" /> Add
                            property
                        </button>
                    </div>

                    {/* Type switcher */}
                    <div className="flex gap-2 overflow-x-auto pb-1 mb-4 -mx-1 px-1">
                        <button
                            type="button"
                            onClick={() => openType("all")}
                            className={`shrink-0 px-4 py-2 rounded-full text-[12px] font-medium border transition ${activeType === "all" ? "bg-black text-white border-black" : "bg-white text-gray-600 border-gray-200 hover:border-black"}`}
                        >
                            All
                        </button>
                        {typeCards.map((t) => (
                            <button
                                key={t.key}
                                type="button"
                                onClick={() => openType(t.key)}
                                className={`shrink-0 px-4 py-2 rounded-full text-[12px] font-medium border inline-flex items-center gap-2 transition ${activeType === t.key ? "bg-black text-white border-black" : "bg-white text-gray-600 border-gray-200 hover:border-black"}`}
                            >
                                <Icon
                                    name={styleFor(t.key).icon}
                                    className="w-3.5 h-3.5"
                                />{" "}
                                {t.label}
                                <span
                                    className={`text-[10px] ${activeType === t.key ? "text-white/70" : "text-gray-400"}`}
                                >
                                    {t.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Search + filter */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-full px-4 py-2.5 flex-1 min-w-[220px]">
                            <Icon
                                name="search"
                                className="w-4 h-4 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by seller, area, city, title or ID"
                                className="bg-transparent border-0 outline-none ring-0 focus:outline-none focus:ring-0 focus:border-0 shadow-none text-[13px] flex-1 placeholder:text-gray-400"
                            />

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="text-gray-400 hover:text-black"
                                    aria-label="Clear search"
                                >
                                    <Icon name="close" className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => setShowFilter(!showFilter)}
                            className={`border rounded-full px-4 py-2.5 text-[12px] font-medium inline-flex items-center gap-2 transition ${showFilter ? "bg-black text-white border-black" : "border-gray-200 hover:border-black"}`}
                        >
                            <Icon name="filter" className="w-4 h-4" /> Filters
                        </button>
                    </div>

                    {showFilter && (
                        <div className="bg-[#F9F9F9] rounded-2xl p-4 mb-4">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div>
                                    <span className="text-[11px] text-gray-400">
                                        Min area
                                    </span>
                                    <input
                                        type="number"
                                        value={minArea}
                                        onChange={(e) =>
                                            setMinArea(e.target.value)
                                        }
                                        placeholder="e.g. 5"
                                        className={filterInput}
                                    />
                                </div>
                                <div>
                                    <span className="text-[11px] text-gray-400">
                                        Max area
                                    </span>
                                    <input
                                        type="number"
                                        value={maxArea}
                                        onChange={(e) =>
                                            setMaxArea(e.target.value)
                                        }
                                        placeholder="e.g. 10"
                                        className={filterInput}
                                    />
                                </div>
                                <div>
                                    <span className="text-[11px] text-gray-400">
                                        Min covered area
                                    </span>
                                    <input
                                        type="number"
                                        value={minCovered}
                                        onChange={(e) =>
                                            setMinCovered(e.target.value)
                                        }
                                        placeholder="e.g. 1000"
                                        className={filterInput}
                                    />
                                </div>
                                <div>
                                    <span className="text-[11px] text-gray-400">
                                        Max covered area
                                    </span>
                                    <input
                                        type="number"
                                        value={maxCovered}
                                        onChange={(e) =>
                                            setMaxCovered(e.target.value)
                                        }
                                        placeholder="e.g. 3000"
                                        className={filterInput}
                                    />
                                </div>
                                <div>
                                    <span className="text-[11px] text-gray-400">
                                        Status
                                    </span>
                                    <select
                                        value={statusFilter}
                                        onChange={(e) =>
                                            setStatusFilter(e.target.value)
                                        }
                                        className={filterInput}
                                    >
                                        <option value="">All status</option>
                                        <option value="active">Active</option>
                                        <option value="pending">Pending</option>
                                        <option value="sold">Sold</option>
                                    </select>
                                </div>
                                <div>
                                    <span className="text-[11px] text-gray-400">
                                        Sale / Rent
                                    </span>
                                    <select
                                        value={listingFilter}
                                        onChange={(e) =>
                                            setListingFilter(e.target.value)
                                        }
                                        className={filterInput}
                                    >
                                        <option value="">All</option>
                                        <option value="Sale">Sale</option>
                                        <option value="Rent">Rent</option>
                                    </select>
                                </div>
                                <div className="col-span-2 flex gap-2 items-end">
                                    <button
                                        onClick={() => setShowFilter(false)}
                                        className="flex-1 bg-black text-white py-2.5 rounded-full text-[13px] font-medium"
                                    >
                                        Apply
                                    </button>
                                    <button
                                        onClick={clearFilter}
                                        className="flex-1 bg-white border border-gray-200 py-2.5 rounded-full text-[13px]"
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Table */}
                    <div className="overflow-x-auto rounded-2xl border border-gray-100">
                        <table className="w-full text-left min-w-[900px]">
                            <thead>
                                <tr className="text-[11px] text-gray-400 bg-gray-50">
                                    <th className="py-3 px-4 font-medium">
                                        Property
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        Seller
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        City / Location
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        Type
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        Price
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        Bed / Bath
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        Area
                                    </th>
                                    <th className="py-3 px-4 font-medium">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody key={activeType + search}>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="8"
                                            className="text-center py-14 text-gray-400 text-[13px]"
                                        >
                                            <div className="w-12 h-12 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-3">
                                                <Icon
                                                    name="search"
                                                    className="w-6 h-6"
                                                />
                                            </div>
                                            No{" "}
                                            {activeType === "all"
                                                ? ""
                                                : activeLabel.toLowerCase() +
                                                  " "}
                                            properties match your search.
                                            <br />
                                            <button
                                                onClick={clearFilter}
                                                className="mt-3 bg-black text-white px-4 py-2 rounded-full text-[12px]"
                                            >
                                                Reset filters
                                            </button>
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((p, index) => {
                                        const k =
                                            typeKey(p.property_type) || "other";
                                        const st = styleFor(k);
                                        const status = (
                                            p.status || ""
                                        ).toLowerCase();
                                        return (
                                            <tr
                                                key={p.id}
                                                onClick={() =>
                                                    (window.location.href = `/admin/properties/${p.id}`)
                                                }
                                                style={{
                                                    animationDelay: `${Math.min(index, 12) * 0.04}s`,
                                                }}
                                                className="row-anim border-t border-gray-100 text-[13px] hover:bg-gray-50 cursor-pointer transition-colors"
                                                title="Open full details"
                                            >
                                                <td className="py-3 px-4">
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className={`w-10 h-10 rounded-xl ${st.tile} flex items-center justify-center shrink-0`}
                                                        >
                                                            <Icon
                                                                name={st.icon}
                                                                className="w-5 h-5"
                                                            />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900">
                                                                {p.title}
                                                            </p>
                                                            <p className="text-[11px] text-gray-400">
                                                                {p.listing_type}{" "}
                                                                · {p.category}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span className="inline-flex items-center gap-1.5 text-gray-700">
                                                        <Icon
                                                            name="user"
                                                            className="w-3.5 h-3.5 text-gray-400"
                                                        />
                                                        {p.seller?.full_name ||
                                                            p.seller?.name ||
                                                            `#${p.seller_id}`}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 text-gray-500">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <Icon
                                                            name="pin"
                                                            className="w-3.5 h-3.5 text-gray-400"
                                                        />
                                                        {p.city}, {p.province}
                                                    </span>
                                                    <p className="text-[11px] ml-5">
                                                        {p.location}{" "}
                                                        {p.area_name
                                                            ? `- ${p.area_name}`
                                                            : ""}
                                                    </p>
                                                </td>
                                                <td className="py-3 px-4">
                                                    {p.property_type}
                                                </td>
                                                <td className="py-3 px-4 font-bold whitespace-nowrap">
                                                    {p.currency || "PKR"}{" "}
                                                    {Number(
                                                        p.price,
                                                    ).toLocaleString()}
                                                </td>
                                                <td className="py-3 px-4">
                                                    {p.bedrooms || 0} Bed /{" "}
                                                    {p.bathrooms || 0} Bath
                                                </td>
                                                <td className="py-3 px-4 whitespace-nowrap">
                                                    {p.area_size} {p.area_unit}{" "}
                                                    {p.covered_area ? (
                                                        <span className="text-[11px] text-gray-400 block">
                                                            Covered:{" "}
                                                            {p.covered_area}
                                                        </span>
                                                    ) : (
                                                        ""
                                                    )}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span
                                                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium ring-1 ring-inset capitalize ${STATUS_STYLES[status] || "bg-gray-50 text-gray-600 ring-gray-200"}`}
                                                    >
                                                        {p.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* =====================  ADD PROPERTY MODAL  ===================== */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <form
                        onSubmit={submit}
                        className="bg-white rounded-3xl p-6 w-full max-w-[750px] max-h-[90vh] overflow-y-auto shadow-2xl"
                    >
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="font-bold text-[18px]">
                                {step === 1
                                    ? "Step 1: Add seller"
                                    : "Step 2: Add property"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center"
                                aria-label="Close"
                            >
                                <Icon name="close" className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex gap-2 mb-4">
                            <div
                                className={`flex-1 h-1.5 rounded-full ${step >= 1 ? "bg-black" : "bg-gray-200"}`}
                            ></div>
                            <div
                                className={`flex-1 h-1.5 rounded-full ${step >= 2 ? "bg-black" : "bg-gray-200"}`}
                            ></div>
                        </div>
                        <p className="text-[12px] text-gray-400 mb-4">
                            {step === 1
                                ? "Seller details appear on the Sellers page. All fields are optional."
                                : `Seller: ${data.seller_full_name || "Walk-in Seller"}. Fill in the property details. All fields are optional.`}
                        </p>

                        {step === 1 && (
                            <div>
                                <p className="font-bold text-[13px] mb-2">
                                    Seller details
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                                    <Field label="Seller full name">
                                        <input
                                            placeholder="Ali Khan"
                                            value={data.seller_full_name}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_full_name",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Seller email">
                                        <input
                                            type="email"
                                            placeholder="ali@gmail.com"
                                            value={data.seller_email}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_email",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Seller phone">
                                        <input
                                            placeholder="03001234567"
                                            value={data.seller_phone}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_phone",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Seller WhatsApp">
                                        <input
                                            placeholder="03001234567"
                                            value={data.seller_whatsapp}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_whatsapp",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Seller password">
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            value={data.seller_password}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_password",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Seller type">
                                        <select
                                            value={data.seller_type}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_type",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option value="individual">
                                                Individual
                                            </option>
                                            <option value="agency">
                                                Agency
                                            </option>
                                            <option value="builder">
                                                Builder
                                            </option>
                                        </select>
                                    </Field>
                                    <Field label="Seller CNIC">
                                        <input
                                            placeholder="4130412345671"
                                            value={data.seller_cnic}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_cnic",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Company name">
                                        <input
                                            placeholder="Ali Properties"
                                            value={data.seller_company_name}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_company_name",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Office address">
                                        <input
                                            placeholder="Latifabad, Hyderabad"
                                            value={data.seller_office_address}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_office_address",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Seller city">
                                        <input
                                            placeholder="Hyderabad"
                                            value={data.seller_city}
                                            onChange={(e) =>
                                                setData(
                                                    "seller_city",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="w-full bg-black text-white py-3 rounded-full text-[13px] font-medium hover:bg-gray-800 transition"
                                >
                                    Next: property details
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div>
                                {errors.images && (
                                    <p className="text-red-500 text-[12px] mb-2">
                                        There is a problem with an image. Use
                                        images under 5MB.
                                    </p>
                                )}
                                {errors.videos && (
                                    <p className="text-red-500 text-[12px] mb-2">
                                        There is a problem with a video. Use MP4
                                        files up to 50MB.
                                    </p>
                                )}
                                <div className="mb-4 p-3 bg-emerald-50 text-emerald-800 rounded-xl text-[12px]">
                                    Seller ready:{" "}
                                    <b>
                                        {data.seller_full_name ||
                                            "Walk-in Seller"}
                                    </b>{" "}
                                    (
                                    {data.seller_email ||
                                        "an email will be created automatically"}
                                    )
                                </div>

                                <p className="font-bold text-[13px] mb-2">
                                    Property details
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                                    <Field label="Title">
                                        <input
                                            placeholder="4 Marla House"
                                            value={data.title}
                                            onChange={(e) =>
                                                setData("title", e.target.value)
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Price">
                                        <input
                                            type="number"
                                            placeholder="5000000"
                                            value={data.price}
                                            onChange={(e) =>
                                                setData("price", e.target.value)
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <div className="sm:col-span-2">
                                        <Field label="Description">
                                            <textarea
                                                placeholder="Description..."
                                                value={data.description}
                                                onChange={(e) =>
                                                    setData(
                                                        "description",
                                                        e.target.value,
                                                    )
                                                }
                                                className={input + " h-[70px]"}
                                            />
                                        </Field>
                                    </div>
                                    <Field label="Property type">
                                        <select
                                            value={data.property_type}
                                            onChange={(e) =>
                                                setData(
                                                    "property_type",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            {Array.from(
                                                new Set([
                                                    "House",
                                                    "Bungalow",
                                                    "Flat",
                                                    "Plot",
                                                    "Shop",
                                                    "Office",
                                                    "Commercial",
                                                    ...typeCards.map(
                                                        (t) => t.label,
                                                    ),
                                                    data.property_type,
                                                ]),
                                            ).map((t) => (
                                                <option key={t}>{t}</option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field label="Category">
                                        <select
                                            value={data.category}
                                            onChange={(e) =>
                                                setData(
                                                    "category",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>Residential</option>
                                            <option>Commercial</option>
                                        </select>
                                    </Field>
                                    <Field label="Listing type">
                                        <select
                                            value={data.listing_type}
                                            onChange={(e) =>
                                                setData(
                                                    "listing_type",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>Sale</option>
                                            <option>Rent</option>
                                        </select>
                                    </Field>
                                    <Field label="Currency">
                                        <select
                                            value={data.currency}
                                            onChange={(e) =>
                                                setData(
                                                    "currency",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>PKR</option>
                                            <option>USD</option>
                                        </select>
                                    </Field>
                                    <Field label="Status">
                                        <select
                                            value={data.status}
                                            onChange={(e) =>
                                                setData(
                                                    "status",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option value="active">
                                                Active
                                            </option>
                                            <option value="pending">
                                                Pending
                                            </option>
                                            <option value="sold">Sold</option>
                                        </select>
                                    </Field>
                                </div>

                                <p className="font-bold text-[13px] mb-2">
                                    Location
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                                    <Field label="Province">
                                        <input
                                            placeholder="Sindh"
                                            value={data.province}
                                            onChange={(e) =>
                                                setData(
                                                    "province",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="City">
                                        <input
                                            placeholder="Hyderabad"
                                            value={data.city}
                                            onChange={(e) =>
                                                setData("city", e.target.value)
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Location">
                                        <input
                                            placeholder="Latifabad"
                                            value={data.location}
                                            onChange={(e) =>
                                                setData(
                                                    "location",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Area name">
                                        <input
                                            placeholder="Unit 6"
                                            value={data.area_name}
                                            onChange={(e) =>
                                                setData(
                                                    "area_name",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Block">
                                        <input
                                            placeholder="Block A"
                                            value={data.block}
                                            onChange={(e) =>
                                                setData("block", e.target.value)
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Street address">
                                        <input
                                            placeholder="House # 123, Street 4"
                                            value={data.street_address}
                                            onChange={(e) =>
                                                setData(
                                                    "street_address",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                </div>

                                <p className="font-bold text-[13px] mb-2">
                                    Rooms and details
                                </p>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                                    <Field label="Bedrooms">
                                        <input
                                            type="number"
                                            value={data.bedrooms}
                                            onChange={(e) =>
                                                setData(
                                                    "bedrooms",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Bathrooms">
                                        <input
                                            type="number"
                                            value={data.bathrooms}
                                            onChange={(e) =>
                                                setData(
                                                    "bathrooms",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Kitchens">
                                        <input
                                            type="number"
                                            value={data.kitchens}
                                            onChange={(e) =>
                                                setData(
                                                    "kitchens",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Living rooms">
                                        <input
                                            type="number"
                                            value={data.living_rooms}
                                            onChange={(e) =>
                                                setData(
                                                    "living_rooms",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Drawing rooms">
                                        <input
                                            type="number"
                                            value={data.drawing_rooms}
                                            onChange={(e) =>
                                                setData(
                                                    "drawing_rooms",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Dining rooms">
                                        <input
                                            type="number"
                                            value={data.dining_rooms}
                                            onChange={(e) =>
                                                setData(
                                                    "dining_rooms",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Floors">
                                        <input
                                            type="number"
                                            value={data.floors}
                                            onChange={(e) =>
                                                setData(
                                                    "floors",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Floor number">
                                        <input
                                            type="number"
                                            value={data.floor_number}
                                            onChange={(e) =>
                                                setData(
                                                    "floor_number",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Balconies">
                                        <input
                                            type="number"
                                            value={data.balconies}
                                            onChange={(e) =>
                                                setData(
                                                    "balconies",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Parking spaces">
                                        <input
                                            type="number"
                                            value={data.parking_spaces}
                                            onChange={(e) =>
                                                setData(
                                                    "parking_spaces",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Area size">
                                        <input
                                            type="number"
                                            placeholder="4"
                                            value={data.area_size}
                                            onChange={(e) =>
                                                setData(
                                                    "area_size",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Area unit">
                                        <select
                                            value={data.area_unit}
                                            onChange={(e) =>
                                                setData(
                                                    "area_unit",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>Marla</option>
                                            <option>Kanal</option>
                                            <option>Sq Ft</option>
                                            <option>Sq Yard</option>
                                            <option>Acre</option>
                                        </select>
                                    </Field>
                                    <Field label="Covered area">
                                        <input
                                            type="number"
                                            placeholder="2000"
                                            value={data.covered_area}
                                            onChange={(e) =>
                                                setData(
                                                    "covered_area",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Furnishing">
                                        <select
                                            value={data.furnishing_status}
                                            onChange={(e) =>
                                                setData(
                                                    "furnishing_status",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>Unfurnished</option>
                                            <option>Furnished</option>
                                            <option>Semi Furnished</option>
                                        </select>
                                    </Field>
                                    <Field label="Construction date">
                                        <input
                                            type="month"
                                            value={data.construction_year}
                                            onChange={(e) =>
                                                setData(
                                                    "construction_year",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Condition">
                                        <select
                                            value={data.property_condition}
                                            onChange={(e) =>
                                                setData(
                                                    "property_condition",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>New</option>
                                            <option>Good</option>
                                            <option>Old</option>
                                            <option>Under Construction</option>
                                        </select>
                                    </Field>
                                    <Field label="Possession">
                                        <select
                                            value={data.possession_status}
                                            onChange={(e) =>
                                                setData(
                                                    "possession_status",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option>Ready</option>
                                            <option>On Installment</option>
                                            <option>After 6 Months</option>
                                        </select>
                                    </Field>
                                    <Field label="Facing">
                                        <input
                                            placeholder="North / South"
                                            value={data.facing}
                                            onChange={(e) =>
                                                setData(
                                                    "facing",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        />
                                    </Field>
                                    <Field label="Featured?">
                                        <select
                                            value={data.is_featured}
                                            onChange={(e) =>
                                                setData(
                                                    "is_featured",
                                                    e.target.value,
                                                )
                                            }
                                            className={input}
                                        >
                                            <option value={0}>No</option>
                                            <option value={1}>Yes</option>
                                        </select>
                                    </Field>
                                </div>

                                <p className="font-bold text-[13px] mb-2">
                                    Photos and videos
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                                    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 text-center">
                                        <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center mx-auto mb-2">
                                            <Icon
                                                name="image"
                                                className="w-5 h-5"
                                            />
                                        </div>
                                        <p className="text-[13px] font-medium">
                                            Photos
                                        </p>
                                        <p className="text-[11px] text-gray-400 mb-2">
                                            Select as many as you like. The
                                            first one becomes the cover.
                                        </p>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={(e) => {
                                                const files = Array.from(
                                                    e.target.files,
                                                );
                                                setData("images", files);
                                                setImagePreviews(
                                                    files.map((f) =>
                                                        URL.createObjectURL(f),
                                                    ),
                                                );
                                            }}
                                            className="text-[12px] w-full"
                                        />
                                        <div className="flex flex-wrap gap-2 mt-2 justify-center">
                                            {imagePreviews.map((src, i) => (
                                                <div
                                                    key={i}
                                                    className="relative"
                                                >
                                                    <img
                                                        src={src}
                                                        alt=""
                                                        className="w-[60px] h-[60px] object-cover rounded-lg"
                                                    />
                                                    {i === 0 && (
                                                        <span className="absolute -top-1 -left-1 bg-black text-white text-[9px] px-1.5 py-0.5 rounded-full">
                                                            Cover
                                                        </span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 text-center">
                                        <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center mx-auto mb-2">
                                            <Icon
                                                name="video"
                                                className="w-5 h-5"
                                            />
                                        </div>
                                        <p className="text-[13px] font-medium">
                                            Videos
                                        </p>
                                        <p className="text-[11px] text-gray-400 mb-2">
                                            MP4 tour or drone view
                                        </p>
                                        <input
                                            type="file"
                                            multiple
                                            accept="video/*"
                                            onChange={(e) => {
                                                const files = Array.from(
                                                    e.target.files,
                                                );
                                                setData("videos", files);
                                                setVideoPreviews(
                                                    files.map((f) =>
                                                        URL.createObjectURL(f),
                                                    ),
                                                );
                                            }}
                                            className="text-[12px] w-full"
                                        />
                                        <div className="flex flex-wrap gap-2 mt-2 justify-center">
                                            {videoPreviews.map((src, i) => (
                                                <video
                                                    key={i}
                                                    src={src}
                                                    className="w-[80px] h-[60px] object-cover rounded-lg bg-black"
                                                    muted
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="flex-1 border border-gray-200 hover:border-black py-3 rounded-full text-[13px] font-medium transition"
                                    >
                                        Back to seller
                                    </button>
                                    <button
                                        disabled={processing}
                                        className="flex-[2] bg-black text-white py-3 rounded-full text-[13px] font-medium hover:bg-gray-800 transition disabled:opacity-60"
                                    >
                                        {processing
                                            ? "Saving..."
                                            : "Save property"}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            )}
        </AdminLayout>
    );
}
