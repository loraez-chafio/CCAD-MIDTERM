<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('job_pricing_specs', function (Blueprint $table) {
            $table->id();

            $table->enum('color_mode', [
                'CMYK',
                'Grayscale',
            ]);

            $table->decimal('unit_print_rate', 10, 2);
            $table->decimal('binding_fee', 10, 2)->default(0);

            $table->timestamps();
            $table->index('color_mode');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_pricing_specs');
    }
};