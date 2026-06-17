<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\ProduitController;
use App\Http\Controllers\Api\BonEntreeController;
use App\Http\Controllers\Api\BonSortieController;
use App\Http\Controllers\Api\AuthController;   // ← Nouveau

// ======================
// AUTHENTIFICATION
// ======================
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// ======================
// ROUTES PROTEGEES
// ======================
Route::middleware('auth:sanctum')->group(function () {

    Route::get('produits/{produit}/mouvements', [ProduitController::class, 'mouvements']);
    Route::get('produits/search', [ProduitController::class, 'search']);

    Route::apiResource('produits', ProduitController::class);
    Route::apiResource('bon-entrees', BonEntreeController::class);
    Route::apiResource('bon-sorties', BonSortieController::class);
});