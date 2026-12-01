<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Seller extends Model
{
    protected $table = 'sellers';
    protected $guarded = [];

    public function properties()
    {
        return $this->hasMany(Property::class, 'seller_id', 'id');
    }
} 