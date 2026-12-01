<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PrintPaperType extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'gsm',
        'paper_size',
        'description',
        'is_available',
    ];

    protected function casts(): array
    {
        return [
            'gsm' => 'integer',
            'is_available' => 'boolean',
        ];
    }

    public function printJobs(): HasMany
    {
        return $this->hasMany(PrintJob::class);
    }
}
