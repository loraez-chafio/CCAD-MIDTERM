<?php

use App\Http\Controllers\ClientController;
use App\Http\Controllers\PrintJobController;
use App\Http\Controllers\JobPricingSpecController;
use App\Http\Controllers\PrintPaperTypeController;
use App\Models\PrintJob;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


// Printing System Welcome Page
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Dashboard
Route::get('/dashboard', function () {
    $jobs = PrintJob::with([
        'client',
        'printPaperType',
        'jobPricingSpec',
        'delivery',
    ])->latest()->get();

    $totalBilling = $jobs->sum(
        fn ($job) => $job->total_job_cost
    );

    $latestJobs = $jobs->take(5)->map(function ($job) {
        return [
            'id' => $job->id,
            'job_number' => $job->job_number,
            'client_name' => $job->client?->client_name ?? 'N/A',
            'paper_type' => $job->printPaperType?->name ?? 'N/A',
            'quantity' => $job->quantity_copies,
            'delivery_status' => $job->delivery?->delivery_status ?? 'Pending',
            'total_cost' => $job->total_job_cost,
        ];
    })->values();

    return Inertia::render('dashboard', [
        'stats' => [
            'totalJobs' => $jobs->count(),

            'pendingJobs' => $jobs->filter(
                fn ($job) => ($job->delivery?->delivery_status ?? 'Pending') === 'Pending'
            )->count(),

            'inProgressJobs' => $jobs->filter(
                fn ($job) => $job->delivery?->delivery_status === 'In Progress'
            )->count(),

            'deliveredJobs' => $jobs->filter(
                fn ($job) => $job->delivery?->delivery_status === 'Delivered'
            )->count(),

            'totalBilling' => $totalBilling,
        ],

        'latestJobs' => $latestJobs,
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

// Protected System Routes
Route::middleware(['auth'])->group(function () {

    // Printing Jobs
    Route::get('/print-jobs', [PrintJobController::class, 'index'])
        ->name('print-jobs.index');

    Route::get('/print-jobs/create', [PrintJobController::class, 'create'])
        ->name('print-jobs.create');

    Route::post('/print-jobs', [PrintJobController::class, 'store'])
        ->name('print-jobs.store');

    Route::get('/print-jobs/{id}/edit', [PrintJobController::class, 'edit'])
        ->name('print-jobs.edit');

    Route::put('/print-jobs/{id}', [PrintJobController::class, 'update'])
        ->name('print-jobs.update');

    Route::delete('/print-jobs/{id}', [PrintJobController::class, 'destroy'])
        ->name('print-jobs.destroy');


    // Paper Type Management
    Route::get('/paper-types', [PrintPaperTypeController::class, 'index'])
        ->name('paper-types.index');

    Route::get('/paper-types/create', [PrintPaperTypeController::class, 'create'])
        ->name('paper-types.create');

    Route::post('/paper-types', [PrintPaperTypeController::class, 'store'])
        ->name('paper-types.store');

    Route::get('/paper-types/{paperType}/edit', [PrintPaperTypeController::class, 'edit'])
        ->name('paper-types.edit');

    Route::put('/paper-types/{paperType}', [PrintPaperTypeController::class, 'update'])
        ->name('paper-types.update');

    Route::delete('/paper-types/{paperType}', [PrintPaperTypeController::class, 'destroy'])
        ->name('paper-types.destroy');


    // Client Management
    Route::get('/clients', [ClientController::class, 'index'])
        ->name('clients.index');

    Route::post('/clients', [ClientController::class, 'store'])
        ->name('clients.store');

    Route::get('/clients/{id}/edit', [ClientController::class, 'edit'])
        ->name('clients.edit');

    Route::put('/clients/{id}', [ClientController::class, 'update'])
        ->name('clients.update');

    Route::delete('/clients/{id}', [ClientController::class, 'destroy'])
        ->name('clients.destroy');


    // Pricing Specifications
    Route::get('/pricing-specs', [JobPricingSpecController::class, 'index'])
        ->name('pricing-specs.index');

    Route::get('/pricing-specs/create', [JobPricingSpecController::class, 'create'])
        ->name('pricing-specs.create');

    Route::post('/pricing-specs', [JobPricingSpecController::class, 'store'])
        ->name('pricing-specs.store');

    Route::get('/pricing-specs/{id}/edit', [JobPricingSpecController::class, 'edit'])
        ->name('pricing-specs.edit');

    Route::put('/pricing-specs/{id}', [JobPricingSpecController::class, 'update'])
        ->name('pricing-specs.update');

    Route::delete('/pricing-specs/{id}', [JobPricingSpecController::class, 'destroy'])
        ->name('pricing-specs.destroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
