<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BonSortie;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BonSortieController extends Controller
{
    public function index()
    {
        $sorties = BonSortie::with('produit')->get();
        return response()->json($sorties);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'numBonSortie' => 'required|string|unique:bon_sorties',
            'produit_id' => 'required|exists:produits,id',
            'qteSortie' => 'required|integer|min:1',
            'dateSortie' => 'required|date'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $produit = Produit::findOrFail($request->produit_id);

        // Vérification du stock disponible
        if ($produit->stock < $request->qteSortie) {
            return response()->json([
                'message' => 'Stock insuffisant pour cette sortie'
            ], 422);
        }

        $bon = BonSortie::create($request->all());

        // Mise à jour du stock
        $produit->decrement('stock', $request->qteSortie);

        return response()->json($bon->load('produit'), 201);
    }

    public function destroy(BonSortie $bonSortie)
    {
        $produit = $bonSortie->produit;
        $produit->increment('stock', $bonSortie->qteSortie);
        
        $bonSortie->delete();
        return response()->json(null, 204);
    }
}