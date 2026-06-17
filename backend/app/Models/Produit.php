<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    use HasFactory;

    protected $fillable = [
        'numProduit',
        'designation',
        'stock'
    ];

    public function bonEntrees()
    {
        return $this->hasMany(BonEntree::class);
    }

    public function bonSorties()
    {
        return $this->hasMany(BonSortie::class);
    }
}