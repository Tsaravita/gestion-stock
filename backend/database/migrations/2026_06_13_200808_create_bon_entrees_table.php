<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bon_entrees', function (Blueprint $table) {
            $table->id();
            $table->string('numBonEntree')->unique();
            $table->foreignId('produit_id')->constrained('produits')->onDelete('cascade');
            $table->integer('qteEntree');
            $table->date('dateEntree');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bon_entrees');
    }
};