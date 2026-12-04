<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    protected $table = 'properties';
    protected $guarded = [];

    public function seller()
    {
        return $this->belongsTo(Seller::class, 'seller_id', 'id');
    }

    public function media()
    {
        return $this->hasMany(PropertyMedia::class, 'property_id', 'id')->orderBy('sort_order');
    }

    public function images()
    {
        return $this->hasMany(PropertyMedia::class, 'property_id', 'id')->where('type', 'image')->orderBy('sort_order');
    }

    public function videos()
    {
        return $this->hasMany(PropertyMedia::class, 'property_id', 'id')->where('type', 'video')->orderBy('sort_order');
    }
} 