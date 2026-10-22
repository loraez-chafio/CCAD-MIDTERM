<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePrintJobRequest;
use App\Http\Requests\UpdatePrintJobRequest;
use App\Models\JobPricingSpec;
use App\Models\PrintJob;
use App\Models\PrintPaperType;
use App\Services\PrintingService;

class PrintJobController extends Controller
{
    public function __construct(
        private PrintingService $printingService
    ) {
    }

    public function index()
    {
        $jobs = PrintJob::with([
            'client',
            'printPaperType',
            'jobPricingSpec',
            'delivery',
        ])->latest()->paginate(10);

        return view('print-jobs.index', compact('jobs'));
    }

    public function create()
    {
        $paperTypes = PrintPaperType::orderBy('name')->get();
        $pricingSpecs = JobPricingSpec::orderBy('id')->get();

        return view('print-jobs.create', compact(
            'paperTypes',
            'pricingSpecs'
        ));
    }

    public function store(StorePrintJobRequest $request)
    {
        $this->printingService->createPrintJob(
            $request->validated()
        );

        return redirect()
            ->route('print-jobs.index')
            ->with('success', 'Printing job created successfully.');
    }

    public function edit($id)
    {
        $printJob = PrintJob::with([
            'client',
            'printPaperType',
            'jobPricingSpec',
            'delivery',
        ])->findOrFail($id);

        $paperTypes = PrintPaperType::orderBy('name')->get();
        $pricingSpecs = JobPricingSpec::orderBy('id')->get();

        return view('print-jobs.edit', compact(
            'printJob',
            'paperTypes',
            'pricingSpecs'
        ));
    }

    public function update(UpdatePrintJobRequest $request, $id)
    {
        $this->printingService->updatePrintJob(
            $request->validated(),
            (int) $id
        );

        return redirect()
            ->route('print-jobs.index')
            ->with('success', 'Printing job updated successfully.');
    }
}