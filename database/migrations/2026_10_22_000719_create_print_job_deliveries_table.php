<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('print_job_deliveries', function (Blueprint $table) {
            $table->id();

            $table->foreignId('print_job_id')
                ->unique()
                ->constrained('print_jobs')
                ->cascadeOnDelete();

            $table->enum('delivery_status', [
                'Pending',
                'In Progress',
                'Ready',
                'Delivered',
            ])->default('Pending');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('print_job_deliveries');
    }
};