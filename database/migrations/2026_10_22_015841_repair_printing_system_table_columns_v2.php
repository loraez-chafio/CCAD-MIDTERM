
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Clients
        if (!Schema::hasColumn('clients', 'client_name')) {
            Schema::table('clients', function (Blueprint $table) {
                $table->string('client_name', 150)->nullable();
            });
        }

        if (!Schema::hasColumn('clients', 'company_name')) {
            Schema::table('clients', function (Blueprint $table) {
                $table->string('company_name', 150)->nullable();
            });
        }

        // Paper types
        if (!Schema::hasColumn('print_paper_types', 'name')) {
            Schema::table('print_paper_types', function (Blueprint $table) {
                $table->string('name', 100)->nullable();
            });
        }

        // Pricing specifications
        if (!Schema::hasColumn('job_pricing_specs', 'color_mode')) {
            Schema::table('job_pricing_specs', function (Blueprint $table) {
                $table->string('color_mode', 20)->nullable();
            });
        }

        if (!Schema::hasColumn('job_pricing_specs', 'unit_print_rate')) {
            Schema::table('job_pricing_specs', function (Blueprint $table) {
                $table->decimal('unit_print_rate', 10, 2)->nullable();
            });
        }

        if (!Schema::hasColumn('job_pricing_specs', 'binding_fee')) {
            Schema::table('job_pricing_specs', function (Blueprint $table) {
                $table->decimal('binding_fee', 10, 2)->default(0);
            });
        }

        // Print jobs
        $jobColumns = [
            'job_number' => fn (Blueprint $table) =>
                $table->string('job_number', 50)->nullable(),
            'client_id' => fn (Blueprint $table) =>
                $table->unsignedBigInteger('client_id')->nullable(),
            'print_paper_type_id' => fn (Blueprint $table) =>
                $table->unsignedBigInteger('print_paper_type_id')->nullable(),
            'job_pricing_spec_id' => fn (Blueprint $table) =>
                $table->unsignedBigInteger('job_pricing_spec_id')->nullable(),
            'quantity_copies' => fn (Blueprint $table) =>
                $table->unsignedInteger('quantity_copies')->nullable(),
            'page_count' => fn (Blueprint $table) =>
                $table->unsignedInteger('page_count')->nullable(),
        ];

        foreach ($jobColumns as $column => $addColumn) {
            if (!Schema::hasColumn('print_jobs', $column)) {
                Schema::table('print_jobs', function (Blueprint $table) use ($addColumn) {
                    $addColumn($table);
                });
            }
        }

        // Delivery records
        if (!Schema::hasColumn('print_job_deliveries', 'print_job_id')) {
            Schema::table('print_job_deliveries', function (Blueprint $table) {
                $table->unsignedBigInteger('print_job_id')->nullable();
            });
        }

        if (!Schema::hasColumn('print_job_deliveries', 'delivery_status')) {
            Schema::table('print_job_deliveries', function (Blueprint $table) {
                $table->string('delivery_status', 20)->default('Pending');
            });
        }
    }

    public function down(): void
    {
        // Intentionally preserve the repaired columns and existing data.
    }
};
