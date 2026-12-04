<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sellers', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email')->unique();
            $table->string('phone');
            $table->string('whatsapp')->nullable();
            $table->string('password');
            $table->string('seller_type')->default('individual');
            $table->string('cnic')->nullable();
            $table->string('company_name')->nullable();
            $table->text('office_address')->nullable();
            $table->string('city')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->string('status')->default('active');
            $table->timestamps();
        });

        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->foreignId('seller_id')->constrained('sellers')->cascadeOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('property_type')->nullable();
            $table->string('category')->nullable();
            $table->string('listing_type')->nullable();
            $table->decimal('price', 15, 2)->default(0);
            $table->string('currency', 10)->default('PKR');
            $table->string('province')->nullable();
            $table->string('city')->nullable();
            $table->string('location')->nullable();
            $table->string('area_name')->nullable();
            $table->string('block')->nullable();
            $table->string('street_address')->nullable();
            $table->unsignedInteger('bedrooms')->nullable();
            $table->unsignedInteger('bathrooms')->nullable();
            $table->unsignedInteger('kitchens')->nullable();
            $table->unsignedInteger('living_rooms')->nullable();
            $table->unsignedInteger('drawing_rooms')->nullable();
            $table->unsignedInteger('dining_rooms')->nullable();
            $table->unsignedInteger('floors')->nullable();
            $table->unsignedInteger('floor_number')->nullable();
            $table->unsignedInteger('balconies')->nullable();
            $table->unsignedInteger('parking_spaces')->nullable();
            $table->decimal('area_size', 12, 2)->nullable();
            $table->string('area_unit')->nullable();
            $table->decimal('covered_area', 12, 2)->nullable();
            $table->string('furnishing_status')->nullable();
            $table->unsignedSmallInteger('construction_year')->nullable();
            $table->string('property_condition')->nullable();
            $table->string('possession_status')->nullable();
            $table->string('facing')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->string('status')->default('active');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('properties');
        Schema::dropIfExists('sellers');
    }
};
