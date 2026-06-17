<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProduitController extends Controller
{
    public function index()
    {
        $produits = Produit::all();
        return response()->json($produits);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'numProduit' => 'required|string|unique:produits',
            'designation' => 'required|string',
            'stock' => 'nullable|integer|min:0'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $produit = Produit::create($request->all());
        return response()->json($produit, 201);
    }

    public function show(Produit $produit)
    {
        return response()->json($produit);
    }

    public function update(Request $request, Produit $produit)
    {
        $validator = Validator::make($request->all(), [
            'numProduit' => 'required|string|unique:produits,numProduit,' . $produit->id,
            'designation' => 'required|string',
            'stock' => 'nullable|integer|min:0'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $produit->update($request->all());
        return response()->json($produit);
    }

    public function destroy(Produit $produit)
    {
        $produit->delete();
        return response()->json(null, 204);
    }

    // Recherche produit
    public function search(Request $request)
    {
        $query = $request->get('q');
        $produits = Produit::where('numProduit', 'LIKE', "%{$query}%")
                    ->orWhere('designation', 'LIKE', "%{$query}%")
                    ->get();
        return response()->json($produits);
    }

    // Mouvements d'un produit
    public function mouvements(Produit $produit)
    {
        $entrees = $produit->bonEntrees()->orderBy('dateEntree', 'desc')->get();
        $sorties = $produit->bonSorties()->orderBy('dateSortie', 'desc')->get();

        return response()->json([
            'produit' => $produit,
            'entrees' => $entrees,
            'sorties' => $sorties
        ]);
    }
}