<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BonEntree extends Model
{
    protected $fillable = [
        'numBonEntree',
        'produit_id',
        'qteEntree',
        'dateEntree'
    ];

    public function produit()
    {
        return $this->belongsTo(Produit::class);
    }
}