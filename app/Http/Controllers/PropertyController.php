<?php

namespace App\Http\Controllers;

use App\Models\Property;
use App\Models\Seller;
use App\Models\PropertyMedia;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PropertyController extends Controller
{
    // ===== 1. LIST + SEARCH + FILTER - BACKEND =====
    public function index(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');
        $listing_type = $request->input('listing_type');
        $property_type = $request->input('property_type');
        $min_area = $request->input('min_area');
        $max_area = $request->input('max_area');
        $min_covered = $request->input('min_covered');
        $max_covered = $request->input('max_covered');
        $min_price = $request->input('min_price');
        $max_price = $request->input('max_price');

        $properties = Property::with(['seller', 'media'])
            ->when($search, function ($q) use ($search) {
                $q->where(function ($query) use ($search) {
                    // 👇 Title, Location, Area, City, Block, Keyword
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('location', 'like', "%{$search}%")
                        ->orWhere('area_name', 'like', "%{$search}%")
                        ->orWhere('city', 'like', "%{$search}%")
                        ->orWhere('province', 'like', "%{$search}%")
                        ->orWhere('block', 'like', "%{$search}%")
                        ->orWhere('street_address', 'like', "%{$search}%")
                        ->orWhere('property_type', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%")
                        ->orWhere('facing', 'like', "%{$search}%");

                    // 👇 ID se bhi - sirf jab number ho, warna error aata hai
                    if (is_numeric($search)) {
                        $query->orWhere('id', $search);
                    }

                    // 👇 SELLER / USER KE NAME SE SEARCH
                    $query->orWhereHas('seller', function ($sq) use ($search) {
                        $sq->where('full_name', 'like', "%{$search}%")
                            ->orWhere('phone', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%")
                            ->orWhere('city', 'like', "%{$search}%");
                    });
                });
            })
            // 👇 FILTERS
            ->when($status, fn($q) => $q->where('status', $status))
            ->when($listing_type, fn($q) => $q->where('listing_type', $listing_type))
            ->when($property_type, fn($q) => $q->where('property_type', $property_type))
            // 👇 AREA WISE - LENGTH WISE
            ->when($min_area, fn($q) => $q->where('area_size', '>=', $min_area))
            ->when($max_area, fn($q) => $q->where('area_size', '<=', $max_area))
            // 👇 COVERED AREA WISE
            ->when($min_covered, fn($q) => $q->where('covered_area', '>=', $min_covered))
            ->when($max_covered, fn($q) => $q->where('covered_area', '<=', $max_covered))
            // 👇 PRICE WISE
            ->when($min_price, fn($q) => $q->where('price', '>=', $min_price))
            ->when($max_price, fn($q) => $q->where('price', '<=', $max_price))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Admin/Properties', [
            'properties' => $properties,
            'filters' => $request->only(['search', 'status', 'listing_type', 'property_type', 'min_area', 'max_area', 'min_covered', 'max_covered', 'min_price', 'max_price']),
        ]);
    }

    // ===== 2. SINGLE PROPERTY SHOW - GALLERY WALA =====
    public function show($id)
    {
        $property = Property::with(['seller', 'media'])->findOrFail($id);
        return Inertia::render('Admin/PropertyShow', [
            'property' => $property,
        ]);
    }

    // ===== 3. SAVE - SELLER + PROPERTY - KHALI FORM BHI SAVE HOGA =====
    public function storeWithSeller(Request $request)
    {
        $request->validate([
            // 👇 Sab nullable - Koi required nahi, khali bhi chalega
            'seller_full_name' => 'nullable|string|max:255',
            'seller_email' => 'nullable|string|max:255',
            'seller_phone' => 'nullable|string|max:50',
            'seller_whatsapp' => 'nullable|string|max:50',
            'seller_password' => 'nullable|string|max:255',
            'seller_type' => 'nullable|string',
            'seller_cnic' => 'nullable|string|max:50',
            'seller_company_name' => 'nullable|string|max:255',
            'seller_office_address' => 'nullable|string',
            'seller_city' => 'nullable|string|max:100',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'property_type' => 'nullable|string',
            'category' => 'nullable|string',
            'listing_type' => 'nullable|string',
            'price' => 'nullable|numeric',
            'currency' => 'nullable|string',
            'province' => 'nullable|string',
            'city' => 'nullable|string',
            'location' => 'nullable|string',
            'area_name' => 'nullable|string',
            'block' => 'nullable|string',
            'street_address' => 'nullable|string',
            'bedrooms' => 'nullable|numeric',
            'bathrooms' => 'nullable|numeric',
            'kitchens' => 'nullable|numeric',
            'living_rooms' => 'nullable|numeric',
            'drawing_rooms' => 'nullable|numeric',
            'dining_rooms' => 'nullable|numeric',
            'floors' => 'nullable|numeric',
            'floor_number' => 'nullable|numeric',
            'balconies' => 'nullable|numeric',
            'parking_spaces' => 'nullable|numeric',
            'area_size' => 'nullable|numeric',
            'area_unit' => 'nullable|string',
            'covered_area' => 'nullable|numeric',
            'furnishing_status' => 'nullable|string',
            'construction_year' => 'nullable|string',
            'property_condition' => 'nullable|string',
            'possession_status' => 'nullable|string',
            'facing' => 'nullable|string',
            'is_featured' => 'nullable',
            'status' => 'nullable|string',
            'images.*' => 'nullable|image|max:5120',
            'videos.*' => 'nullable|mimetypes:video/mp4,video/quicktime|max:51200',
        ]);

        // 👇 Email duplicate ho to naya bana do - Warna unique error aayega
        $email = $request->seller_email ?: 'seller'.time().'@gmail.com';
        if (Seller::where('email', $email)->exists()) {
            $email = 'seller'.time().rand(100, 999).'@gmail.com';
        }

        $seller = Seller::create([
            'full_name' => $request->seller_full_name ?: 'Walk-in Seller',
            'email' => $email,
            'phone' => $request->seller_phone ?: '03000000000',
            'whatsapp' => $request->seller_whatsapp,
            'password' => bcrypt($request->seller_password ?: '123456'),
            'seller_type' => $request->seller_type ?: 'individual',
            'cnic' => $request->seller_cnic,
            'company_name' => $request->seller_company_name,
            'office_address' => $request->seller_office_address,
            'city' => $request->seller_city ?: 'Hyderabad',
        ]);

        $property = Property::create([
            'seller_id' => $seller->id,
            'title' => $request->title ?: 'New Property',
            'description' => $request->description,
            'property_type' => $request->property_type ?: 'House',
            'category' => $request->category ?: 'Residential',
            'listing_type' => $request->listing_type ?: 'Sale',
            'price' => $request->price ?: 0,
            'currency' => $request->currency ?: 'PKR',
            'province' => $request->province ?: 'Sindh',
            'city' => $request->city ?: ($request->seller_city ?: 'Hyderabad'),
            'location' => $request->location,
            'area_name' => $request->area_name,
            'block' => $request->block,
            'street_address' => $request->street_address,
            'bedrooms' => $request->bedrooms ?: 0,
            'bathrooms' => $request->bathrooms ?: 0,
            'kitchens' => $request->kitchens ?: 0,
            'living_rooms' => $request->living_rooms ?: 0,
            'drawing_rooms' => $request->drawing_rooms ?: 0,
            'dining_rooms' => $request->dining_rooms ?: 0,
            'floors' => $request->floors ?: 0,
            'floor_number' => $request->floor_number,
            'balconies' => $request->balconies ?: 0,
            'parking_spaces' => $request->parking_spaces ?: 0,
            'area_size' => $request->area_size ?: 0,
            'area_unit' => $request->area_unit ?: 'Marla',
            'covered_area' => $request->covered_area,
            'furnishing_status' => $request->furnishing_status ?: 'Unfurnished',
            'construction_year' => $request->construction_year,
            'property_condition' => $request->property_condition ?: 'Good',
            'possession_status' => $request->possession_status ?: 'Ready',
            'facing' => $request->facing,
            'is_featured' => $request->is_featured ?: 0,
            'status' => $request->status ?: 'active',
        ]);

        // 👇 PHOTOS SAVE
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $i => $img) {
                $path = $img->store('properties', 'public');
                PropertyMedia::create([
                    'property_id' => $property->id,
                    'file_path' => $path,
                    'type' => 'image',
                    'is_cover' => $i === 0 ? 1 : 0,
                    'title' => $property->title,
                ]);
            }
        }

        // 👇 VIDEOS SAVE
        if ($request->hasFile('videos')) {
            foreach ($request->file('videos') as $vid) {
                $path = $vid->store('properties', 'public');
                PropertyMedia::create([
                    'property_id' => $property->id,
                    'file_path' => $path,
                    'type' => 'video',
                    'title' => $property->title . ' Video',
                ]);
            }
        }

        return redirect()->back()->with('success', 'Property Save Ho Gayi!');
    }

    // ===== 4. DELETE =====
    public function destroy($id)
    {
        $property = Property::findOrFail($id);
        $property->delete();
        return redirect()->back()->with('success', 'Property Delete Ho Gayi!');
    }
} 