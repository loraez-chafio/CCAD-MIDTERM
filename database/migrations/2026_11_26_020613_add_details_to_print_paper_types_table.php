<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Remove the old name-only unique index if it exists.
        if (Schema::hasIndex('print_paper_types', 'print_paper_types_name_unique')) {
            Schema::table('print_paper_types', function (Blueprint $table) {
                $table->dropUnique('print_paper_types_name_unique');
            });
        }

        // Add the new detail columns (skipping any that already exist).
        $addGsm = ! Schema::hasColumn('print_paper_types', 'gsm');
        $addPaperSize = ! Schema::hasColumn('print_paper_types', 'paper_size');
        $addDescription = ! Schema::hasColumn('print_paper_types', 'description');
        $addIsAvailable = ! Schema::hasColumn('print_paper_types', 'is_available');

        if ($addGsm || $addPaperSize || $addDescription || $addIsAvailable) {
            Schema::table('print_paper_types', function (Blueprint $table) use (
                $addGsm,
                $addPaperSize,
                $addDescription,
                $addIsAvailable
            ) {
                if ($addGsm) {
                    $table->unsignedSmallInteger('gsm')->nullable();
                }

                if ($addPaperSize) {
                    $table->string('paper_size', 50)->nullable();
                }

                if ($addDescription) {
                    $table->text('description')->nullable();
                }

                if ($addIsAvailable) {
                    $table->boolean('is_available')->default(true);
                }
            });
        }

        // Allow the same paper name with different GSM or sizes.
        if (! Schema::hasIndex('print_paper_types', 'print_paper_types_details_unique')) {
            Schema::table('print_paper_types', function (Blueprint $table) {
                $table->unique(['name', 'gsm', 'paper_size'], 'print_paper_types_details_unique');
            });
        }
    }

    public function down(): void
    {
        // Drop the index first, because it depends on the columns below.
        if (Schema::hasIndex('print_paper_types', 'print_paper_types_details_unique')) {
            Schema::table('print_paper_types', function (Blueprint $table) {
                $table->dropUnique('print_paper_types_details_unique');
            });
        }

        $columns = array_values(array_filter(
            ['gsm', 'paper_size', 'description', 'is_available'],
            fn (string $column) => Schema::hasColumn('print_paper_types', $column)
        ));

        if ($columns !== []) {
            Schema::table('print_paper_types', function (Blueprint $table) use ($columns) {
                $table->dropColumn($columns);
            });
        }
    }
};