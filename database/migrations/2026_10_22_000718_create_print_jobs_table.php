<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('print_jobs', function (Blueprint $table) {
            $table->id();

            $table->string('job_number', 50)->unique();

            $table->foreignId('client_id')
                ->constrained('clients')
                ->restrictOnDelete();

            $table->foreignId('print_paper_type_id')
                ->constrained('print_paper_types')
                ->restrictOnDelete();

            $table->foreignId('job_pricing_spec_id')
                ->constrained('job_pricing_specs')
                ->restrictOnDelete();

            $table->unsignedInteger('quantity_copies');
            $table->unsignedInteger('page_count');

            $table->timestamps();

            $table->index(['client_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('print_jobs');
    }
};