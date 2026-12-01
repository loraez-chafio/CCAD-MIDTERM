
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        /*
        |--------------------------------------------------------------------------
        | 1. Repair Clients
        |--------------------------------------------------------------------------
        */

        $addClientName = !Schema::hasColumn('clients', 'client_name');
        $addCompanyName = !Schema::hasColumn('clients', 'company_name');

        if ($addClientName || $addCompanyName) {
            Schema::table('clients', function (Blueprint $table) use (
                $addClientName,
                $addCompanyName
            ) {
                if ($addClientName) {
                    $table->string('client_name', 150)->nullable();
                }

                if ($addCompanyName) {
                    $table->string('company_name', 150)->nullable();
                }
            });
        }

        /*
        |--------------------------------------------------------------------------
        | 2. Repair Paper Types
        |--------------------------------------------------------------------------
        */

        if (!Schema::hasColumn('print_paper_types', 'name')) {
            Schema::table('print_paper_types', function (Blueprint $table) {
                $table->string('name', 100)->nullable();
            });
        }

        /*
        |--------------------------------------------------------------------------
        | 3. Repair Pricing Specifications
        |--------------------------------------------------------------------------
        */

        $addColorMode = !Schema::hasColumn('job_pricing_specs', 'color_mode');
        $addUnitRate = !Schema::hasColumn('job_pricing_specs', 'unit_print_rate');
        $addBindingFee = !Schema::hasColumn('job_pricing_specs', 'binding_fee');

        if ($addColorMode || $addUnitRate || $addBindingFee) {
            Schema::table('job_pricing_specs', function (Blueprint $table) use (
                $addColorMode,
                $addUnitRate,
                $addBindingFee
            ) {
                if ($addColorMode) {
                    $table->string('color_mode', 20)->nullable();
                }

                if ($addUnitRate) {
                    $table->decimal('unit_print_rate', 10, 2)->nullable();
                }

                if ($addBindingFee) {
                    $table->decimal('binding_fee', 10, 2)->default(0);
                }
            });
        }

        /*
        |--------------------------------------------------------------------------
        | 4. Repair Print Jobs
        |--------------------------------------------------------------------------
        */

        $printJobColumns = [
            'job_number' => !Schema::hasColumn('print_jobs', 'job_number'),
            'client_id' => !Schema::hasColumn('print_jobs', 'client_id'),
            'print_paper_type_id' => !Schema::hasColumn('print_jobs', 'print_paper_type_id'),
            'job_pricing_spec_id' => !Schema::hasColumn('print_jobs', 'job_pricing_spec_id'),
            'quantity_copies' => !Schema::hasColumn('print_jobs', 'quantity_copies'),
            'page_count' => !Schema::hasColumn('print_jobs', 'page_count'),
        ];

        if (in_array(true, $printJobColumns, true)) {
            Schema::table('print_jobs', function (Blueprint $table) use ($printJobColumns) {
                if ($printJobColumns['job_number']) {
                    $table->string('job_number', 50)->nullable();
                }

                if ($printJobColumns['client_id']) {
                    $table->unsignedBigInteger('client_id')->nullable();
                }

                if ($printJobColumns['print_paper_type_id']) {
                    $table->unsignedBigInteger('print_paper_type_id')->nullable();
                }

                if ($printJobColumns['job_pricing_spec_id']) {
                    $table->unsignedBigInteger('job_pricing_spec_id')->nullable();
                }

                if ($printJobColumns['quantity_copies']) {
                    $table->unsignedInteger('quantity_copies')->nullable();
                }

                if ($printJobColumns['page_count']) {
                    $table->unsignedInteger('page_count')->nullable();
                }
            });
        }

        /*
        |--------------------------------------------------------------------------
        | 5. Repair Delivery Records
        |--------------------------------------------------------------------------
        */

        $addPrintJobId = !Schema::hasColumn('print_job_deliveries', 'print_job_id');
        $addDeliveryStatus = !Schema::hasColumn('print_job_deliveries', 'delivery_status');

        if ($addPrintJobId || $addDeliveryStatus) {
            Schema::table('print_job_deliveries', function (Blueprint $table) use (
                $addPrintJobId,
                $addDeliveryStatus
            ) {
                if ($addPrintJobId) {
                    $table->unsignedBigInteger('print_job_id')->nullable();
                }

                if ($addDeliveryStatus) {
                    $table->string('delivery_status', 20)->default('Pending');
                }
            });
        }

        /*
        |--------------------------------------------------------------------------
        | 6. Create Missing Unique Indexes
        |--------------------------------------------------------------------------
        */

        if (!Schema::hasIndex('print_paper_types', 'print_paper_types_name_unique')) {
            DB::statement(
                'CREATE UNIQUE INDEX print_paper_types_name_unique
                 ON print_paper_types (name)'
            );
        }

        if (!Schema::hasIndex('print_jobs', 'print_jobs_job_number_unique')) {
            DB::statement(
                'CREATE UNIQUE INDEX print_jobs_job_number_unique
                 ON print_jobs (job_number)'
            );
        }

        if (!Schema::hasIndex('print_job_deliveries', 'print_job_deliveries_print_job_id_unique')) {
            DB::statement(
                'CREATE UNIQUE INDEX print_job_deliveries_print_job_id_unique
                 ON print_job_deliveries (print_job_id)'
            );
        }

        /*
        |--------------------------------------------------------------------------
        | 7. Create Missing Lookup Indexes
        |--------------------------------------------------------------------------
        */

        if (!Schema::hasIndex('clients', 'clients_company_name_index')) {
            DB::statement(
                'CREATE INDEX clients_company_name_index
                 ON clients (company_name)'
            );
        }

        if (!Schema::hasIndex('job_pricing_specs', 'job_pricing_specs_color_mode_index')) {
            DB::statement(
                'CREATE INDEX job_pricing_specs_color_mode_index
                 ON job_pricing_specs (color_mode)'
            );
        }

        if (!Schema::hasIndex('print_jobs', 'print_jobs_client_id_created_at_index')) {
            DB::statement(
                'CREATE INDEX print_jobs_client_id_created_at_index
                 ON print_jobs (client_id, created_at)'
            );
        }
    }

    public function down(): void
    {
        // Intentionally preserve repaired columns and existing data.
    }
};
