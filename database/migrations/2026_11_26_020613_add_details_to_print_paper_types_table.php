<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Remove the old name-only index if it exists.
        DB::statement(
            'DROP INDEX IF EXISTS print_paper_types_name_unique'
        );

        Schema::table('print_paper_types', function (Blueprint $table) {
            $table->unsignedSmallInteger('gsm')->nullable();
            $table->string('paper_size', 50)->nullable();
            $table->text('description')->nullable();
            $table->boolean('is_available')->default(true);
        });

        // Allow the same paper name with different GSM or sizes.
        DB::statement(
            'CREATE UNIQUE INDEX print_paper_types_details_unique
             ON print_paper_types (name, gsm, paper_size)'
        );
    }

    public function down(): void
    {
        DB::statement(
            'DROP INDEX IF EXISTS print_paper_types_details_unique'
        );

        Schema::table('print_paper_types', function (Blueprint $table) {
            $table->dropColumn([
                'gsm',
                'paper_size',
                'description',
                'is_available',
            ]);
        });
    }
};
