<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Models\Property;
use App\Models\Seller;
use App\Models\Purchaser;
use App\Models\PropertyMedia; // 👈 NAYA - MEDIA KE LIYE
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Landing');
})->name('home');

Route::get('/properties', function () {
    return Inertia::render('Public/Properties', [
        'properties' => Property::with('media')
            ->where('status', 'active')
            ->latest()
            ->get(),
    ]);
})->name('properties');

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware('auth')
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/admin/dashboard', function () {
        return Inertia::render('Admin/Dashboard', [
            'stats' => fn () => [
                'properties' => [
                    'total' => Property::count(),
                    'active' => Property::where('status', 'active')->count(),
                ],
                'sellers' => [
                    'total' => Seller::count(),
                    'active' => Seller::where('status', 'active')->count(),
                ],
            ],
        ]);
    })->name('admin.dashboard');
});

Route::middleware(['auth', 'role:admin'])->group(function () {

    Route::get('/admin/profile', function () {
        return Inertia::render('Admin/Profile');
    })->name('admin.profile');

    // ===== PROPERTIES =====
    Route::get('/admin/properties', function () {
        return Inertia::render('Admin/Properties', [
            'properties' => Property::with('seller')->latest()->get(),
            'sellers' => Seller::all(),
        ]);
    })->name('admin.properties');

    // 👇👇 CHANGE 1 - SINGLE PROPERTY ME MEDIA BHI LOAD HOGA 👇👇
    Route::get('/admin/properties/{id}', function ($id) {
        return Inertia::render('Admin/PropertyShow', [
            'property' => Property::with(['seller', 'media'])->findOrFail($id),
        ]);
    })->name('admin.properties.show');
    // 👆👆 YAHAN TAK CHANGE 1 👆👆

    // 👇 NAYA - PROPERTY POPUP SE PEHLE SELLER + PHIR PROPERTY - DONO EK SATH SAVE HONGE
    Route::post('/admin/properties-with-seller', function () {
        request()->validate([
            // Seller required
            'seller_full_name' => 'required|string',
            'seller_email' => 'required|email|unique:sellers,email',
            'seller_phone' => 'required|string',
            // Property required
            'title' => 'required|string',
            'city' => 'required|string',
            'price' => 'required|numeric',
            // 👇👇 NAYA - MEDIA VALIDATION 👇👇
            'images.*' => 'nullable|image|max:5120', // 5MB tak
            'videos.*' => 'nullable|mimetypes:video/mp4,video/quicktime,video/x-msvideo,video/webm|max:51200', // 50MB tak
        ]);

        // 1. PEHLE SELLER BANAO - SELLERS TABLE ME JAYEGA
        $seller = Seller::create([
            'full_name' => request('seller_full_name'),
            'email' => request('seller_email'),
            'phone' => request('seller_phone'),
            'whatsapp' => request('seller_whatsapp'),
            'password' => \Hash::make(request('seller_password', 'password')),
            'seller_type' => request('seller_type', 'individual'),
            'cnic' => request('seller_cnic'),
            'company_name' => request('seller_company_name'),
            'office_address' => request('seller_office_address'),
            'city' => request('seller_city', request('city')),
            'is_verified' => 1,
            'status' => 'active',
        ]);

        // 2. PHIR PROPERTY BANAO - PROPERTIES TABLE ME JAYEGI, USI SELLER KI ID SE
        $construction = request('construction_year');
        if ($construction && str_contains($construction, '-')) {
            $construction = explode('-', $construction)[0];
        }
        if ($construction && !is_numeric($construction)) $construction = null;

        $covered = preg_replace('/[^0-9.]/', '', (string) request('covered_area'));
        if ($covered === '') $covered = null;

        // 👇👇 CHANGE 2 - Property::create ko $property = Property::create kiya - taake uski ID media me use ho sake 👇👇
        $property = Property::create([
            'seller_id' => $seller->id,
            'title' => request('title'),
            'slug' => \Str::slug(request('title') . '-' . time()),
            'description' => request('description'),
            'property_type' => request('property_type'),
            'category' => request('category'),
            'listing_type' => request('listing_type'),
            'price' => request('price'),
            'currency' => request('currency', 'PKR'),
            'province' => request('province'),
            'city' => request('city'),
            'location' => request('location'),
            'area_name' => request('area_name'),
            'block' => request('block'),
            'street_address' => request('street_address'),
            'bedrooms' => request('bedrooms'),
            'bathrooms' => request('bathrooms'),
            'kitchens' => request('kitchens'),
            'living_rooms' => request('living_rooms'),
            'drawing_rooms' => request('drawing_rooms'),
            'dining_rooms' => request('dining_rooms'),
            'floors' => request('floors'),
            'floor_number' => request('floor_number'),
            'balconies' => request('balconies'),
            'parking_spaces' => request('parking_spaces'),
            'area_size' => request('area_size'),
            'area_unit' => request('area_unit'),
            'covered_area' => $covered,
            'furnishing_status' => request('furnishing_status'),
            'construction_year' => $construction,
            'property_condition' => request('property_condition'),
            'possession_status' => request('possession_status'),
            'facing' => request('facing'),
            'is_featured' => request('is_featured', 0),
            'status' => request('status', 'active'),
        ]);

        // 👇👇 CHANGE 3 - NAYA - IMAGES SAVE - property_media TABLE ME 👇👇
        if (request()->hasFile('images')) {
            foreach (request()->file('images') as $index => $file) {
                $path = $file->store('properties/media', 'public');
                PropertyMedia::create([
                    'property_id' => $property->id,
                    'type' => 'image',
                    'file_path' => $path,
                    'title' => 'Image ' . ($index + 1),
                    'is_cover' => $index === 0 ? 1 : 0, // Pehli image = Cover
                    'sort_order' => $index,
                ]);
            }
        }

        // 👇👇 CHANGE 4 - NAYA - VIDEOS SAVE - property_media TABLE ME 👇👇
        if (request()->hasFile('videos')) {
            foreach (request()->file('videos') as $index => $file) {
                $path = $file->store('properties/media', 'public');
                PropertyMedia::create([
                    'property_id' => $property->id,
                    'type' => 'video',
                    'file_path' => $path,
                    'title' => 'Video ' . ($index + 1),
                    'is_cover' => 0,
                    'sort_order' => 100 + $index,
                ]);
            }
        }
        // 👆👆 YAHAN TAK MEDIA SAVE 👆👆

        return redirect('/admin/properties');
    });

    // Purana wala bhi rakha hai - agar kabhi sirf property add karni ho
    Route::post('/admin/properties', function () {
        request()->validate([
            'title' => 'required|string',
            'seller_id' => 'required|exists:sellers,id',
            'city' => 'required|string',
            'price' => 'required|numeric',
            'images.*' => 'nullable|image|max:5120',
            'videos.*' => 'nullable|mimetypes:video/mp4,video/quicktime,video/x-msvideo,video/webm|max:51200',
        ]);
        $construction = request('construction_year');
        if ($construction && str_contains($construction, '-')) $construction = explode('-', $construction)[0];
        $covered = preg_replace('/[^0-9.]/', '', (string) request('covered_area'));
        if ($covered === '') $covered = null;
        $property = Property::create([
            'seller_id' => request('seller_id'), 'title' => request('title'),
            'slug' => \Str::slug(request('title') . '-' . time()),
            'description' => request('description'), 'property_type' => request('property_type'),
            'category' => request('category'), 'listing_type' => request('listing_type'),
            'price' => request('price'), 'currency' => request('currency', 'PKR'),
            'province' => request('province'), 'city' => request('city'),
            'location' => request('location'), 'area_name' => request('area_name'),
            'block' => request('block'), 'street_address' => request('street_address'),
            'bedrooms' => request('bedrooms'), 'bathrooms' => request('bathrooms'),
            'kitchens' => request('kitchens'), 'living_rooms' => request('living_rooms'),
            'drawing_rooms' => request('drawing_rooms'), 'dining_rooms' => request('dining_rooms'),
            'floors' => request('floors'), 'floor_number' => request('floor_number'),
            'balconies' => request('balconies'), 'parking_spaces' => request('parking_spaces'),
            'area_size' => request('area_size'), 'area_unit' => request('area_unit'),
            'covered_area' => $covered, 'furnishing_status' => request('furnishing_status'),
            'construction_year' => $construction, 'property_condition' => request('property_condition'),
            'possession_status' => request('possession_status'), 'facing' => request('facing'),
            'is_featured' => request('is_featured', 0), 'status' => request('status', 'active'),
        ]);

        // 👇 Isme bhi media save kar diya - taake dono routes se kaam kare
        if (request()->hasFile('images')) {
            foreach (request()->file('images') as $index => $file) {
                PropertyMedia::create([
                    'property_id' => $property->id, 'type' => 'image',
                    'file_path' => $file->store('properties/media', 'public'),
                    'title' => 'Image ' . ($index + 1),
                    'is_cover' => $index === 0 ? 1 : 0, 'sort_order' => $index,
                ]);
            }
        }
        if (request()->hasFile('videos')) {
            foreach (request()->file('videos') as $index => $file) {
                PropertyMedia::create([
                    'property_id' => $property->id, 'type' => 'video',
                    'file_path' => $file->store('properties/media', 'public'),
                    'title' => 'Video ' . ($index + 1),
                    'is_cover' => 0, 'sort_order' => 100 + $index,
                ]);
            }
        }

        return redirect('/admin/properties');
    });

    // ===== SELLERS =====
    Route::get('/admin/sellers', function () {
        return Inertia::render('Admin/Sellers', [
            'sellers' => Seller::latest()->get(),
        ]);
    })->name('admin.sellers');

    // Seller page se direct seller add karne wala
    Route::post('/admin/sellers', function () {
        request()->validate([
            'full_name' => 'required|string',
            'email' => 'required|email|unique:sellers,email',
            'phone' => 'required|string',
        ]);
        Seller::create([
            'full_name' => request('full_name'), 'email' => request('email'),
            'phone' => request('phone'), 'whatsapp' => request('whatsapp'),
            'password' => \Hash::make(request('password', 'password')),
            'seller_type' => request('seller_type', 'individual'),
            'cnic' => request('cnic'), 'company_name' => request('company_name'),
            'office_address' => request('office_address'), 'city' => request('city'),
            'is_verified' => request('is_verified', 1), 'status' => request('status', 'active'),
        ]);
        return redirect('/admin/sellers');
    });

    // ===== PURCHASERS =====
    Route::get('/admin/purchasers', function () {
        return Inertia::render('Admin/Purchasers', [
            'purchasers' => Purchaser::latest()->get(),
        ]);
    })->name('admin.purchasers');

    // Purchaser page se direct purchaser add karne wala
    Route::post('/admin/purchasers', function () {
        request()->validate([
            'full_name' => 'required|string',
            'email' => 'required|email|unique:purchasers,email',
            'phone' => 'required|string',
        ]);
        Purchaser::create([
            'full_name' => request('full_name'), 'email' => request('email'),
            'phone' => request('phone'), 'whatsapp' => request('whatsapp'),
            'password' => \Hash::make(request('password', 'password')),
            'purchaser_type' => request('purchaser_type', 'individual'),
            'cnic' => request('cnic'), 'company_name' => request('company_name'),
            'office_address' => request('office_address'), 'city' => request('city'),
            'is_verified' => request('is_verified', 1), 'status' => request('status', 'active'),
        ]);
        return redirect('/admin/purchasers');
    });

    Route::get('/admin/pin', function () {
        return Inertia::render('Admin/Pin');
    });
});

require __DIR__.'/auth.php'; 