
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Repair clients
        Schema::table('clients', function (Blueprint $table) {
            $table->string('client_name', 150)->nullable();
            $table->string('company_name', 150)->nullable();
        });

        // 2. Repair paper types
        Schema::table('print_paper_types', function (Blueprint $table) {
            $table->string('name', 100)->nullable();
        });

        // 3. Repair pricing specifications
        Schema::table('job_pricing_specs', function (Blueprint $table) {
            $table->string('color_mode', 20)->nullable();
            $table->decimal('unit_print_rate', 10, 2)->nullable();
            $table->decimal('binding_fee', 10, 2)->default(0);
        });

        // 4. Repair print jobs
        Schema::table('print_jobs', function (Blueprint $table) {
            $table->string('job_number', 50)->nullable();
            $table->unsignedBigInteger('client_id')->nullable();
            $table->unsignedBigInteger('print_paper_type_id')->nullable();
            $table->unsignedBigInteger('job_pricing_spec_id')->nullable();
            $table->unsignedInteger('quantity_copies')->nullable();
            $table->unsignedInteger('page_count')->nullable();
        });

        // 5. Repair delivery records
        Schema::table('print_job_deliveries', function (Blueprint $table) {
            $table->unsignedBigInteger('print_job_id')->nullable();
            $table->string('delivery_status', 20)
                ->default('Pending');
        });

        // Add unique indexes separately for SQLite compatibility.
        DB::statement(
            'CREATE UNIQUE INDEX print_paper_types_name_unique
             ON print_paper_types (name)'
        );

        DB::statement(
            'CREATE UNIQUE INDEX print_jobs_job_number_unique
             ON print_jobs (job_number)'
        );

        DB::statement(
            'CREATE UNIQUE INDEX print_job_deliveries_print_job_id_unique
             ON print_job_deliveries (print_job_id)'
        );

        // Helpful lookup indexes.
        DB::statement(
            'CREATE INDEX clients_company_name_index
             ON clients (company_name)'
        );

        DB::statement(
            'CREATE INDEX job_pricing_specs_color_mode_index
             ON job_pricing_specs (color_mode)'
        );

        DB::statement(
            'CREATE INDEX print_jobs_client_id_created_at_index
             ON print_jobs (client_id, created_at)'
        );
    }

    public function down(): void
    {
        // Intentionally do not remove repaired columns.
        // This avoids accidentally destroying existing application data.
    }
};

