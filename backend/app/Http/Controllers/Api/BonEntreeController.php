<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BonEntree;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BonEntreeController extends Controller
{
    public function index()
    {
        $entrees = BonEntree::with('produit')->get();
        return response()->json($entrees);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'numBonEntree' => 'required|string|unique:bon_entrees',
            'produit_id' => 'required|exists:produits,id',
            'qteEntree' => 'required|integer|min:1',
            'dateEntree' => 'required|date'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $bon = BonEntree::create($request->all());

        // Mise à jour automatique du stock
        $produit = Produit::findOrFail($request->produit_id);
        $produit->increment('stock', $request->qteEntree);

        return response()->json($bon->load('produit'), 201);
    }

    public function show(BonEntree $bonEntree)
    {
        return response()->json($bonEntree->load('produit'));
    }

    public function destroy(BonEntree $bonEntree)
    {
        $produit = $bonEntree->produit;
        $produit->decrement('stock', $bonEntree->qteEntree);
        
        $bonEntree->delete();
        return response()->json(null, 204);
    }
}