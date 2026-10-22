<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PrintJobController;
use App\Http\Controllers\JobPricingSpecController;

Route::get('/', function () {
    return view('welcome');
})->name('home');

// Print Jobs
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