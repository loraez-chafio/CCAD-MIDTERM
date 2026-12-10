<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use LogicException;

class PrintJob extends Model
{
    protected $fillable = [
        'client_id',
        'print_paper_type_id',
        'job_pricing_spec_id',
        'quantity_copies',
        'page_count',
    ];

    protected static function booted(): void
    {
        // Transactions must be kept for record purposes, so deleting is refused.
        static::deleting(function (PrintJob $job) {
            throw new LogicException('Print jobs are transactions and cannot be deleted.');
        });
    }

    protected function casts(): array
    {
        return [
            'quantity_copies' => 'integer',
            'page_count' => 'integer',
        ];
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }

    public function printPaperType(): BelongsTo
    {
        return $this->belongsTo(PrintPaperType::class);
    }

    public function jobPricingSpec(): BelongsTo
    {
        return $this->belongsTo(JobPricingSpec::class);
    }

    public function delivery(): HasOne
    {
        return $this->hasOne(PrintJobDelivery::class);
    }

    public function getTotalJobCostAttribute(): float
    {
        $pricing = $this->jobPricingSpec;

        if (!$pricing) {
            return 0.0;
        }

        return round(
            (
                $this->quantity_copies
                * $this->page_count
                * (float) $pricing->unit_print_rate
            ) + (float) $pricing->binding_fee,
            2
        );
    }
}