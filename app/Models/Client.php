<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Client extends Model
{
    protected $fillable = [
        'client_name',
        'company_name',
    ];

    public function printJobs(): HasMany
    {
        return $this->hasMany(PrintJob::class);
    }
}