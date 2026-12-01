<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PropertyMedia extends Model
{
    protected $table = 'property_media';

    protected $fillable = [
        'property_id', 'type', 'file_path', 'thumbnail_path',
        'title', 'duration', 'is_cover', 'sort_order'
    ];

    public function property()
    {
        return $this->belongsTo(Property::class);
    }

    public function getUrlAttribute()
    {
        return asset('storage/' . $this->file_path);
    }
} 