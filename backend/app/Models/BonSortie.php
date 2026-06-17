<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BonSortie extends Model
{
    protected $fillable = [
        'numBonSortie',
        'produit_id',
        'qteSortie',
        'dateSortie'
    ];

    public function produit()
    {
        return $this->belongsTo(Produit::class);
    }
}