<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JobPricingSpec extends Model
{
    protected $fillable = [
        'color_mode',
        'unit_print_rate',
        'binding_fee',
    ];

    protected function casts(): array
    {
        return [
            'unit_print_rate' => 'decimal:2',
            'binding_fee' => 'decimal:2',
        ];
    }

    public function printJobs(): HasMany
    {
        return $this->hasMany(PrintJob::class);
    }
}