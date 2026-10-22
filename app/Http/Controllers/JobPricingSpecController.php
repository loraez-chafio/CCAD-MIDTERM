<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreJobPricingSpecRequest;
use App\Http\Requests\UpdateJobPricingSpecRequest;
use App\Models\JobPricingSpec;
use App\Services\PrintingService;

class JobPricingSpecController extends Controller
{
    public function __construct(
        private PrintingService $printingService
    ) {
    }

    public function index()
    {
        $pricingSpecs = JobPricingSpec::with('printJobs')
            ->latest()
            ->paginate(10);

        return view(
            'pricing-specs.index',
            compact('pricingSpecs')
        );
    }

    public function create()
    {
        return view('pricing-specs.create');
    }

    public function edit($id)
    {
        $spec = JobPricingSpec::findOrFail($id);

        return view('pricing-specs.edit', compact('spec'));
    }

    public function store(StoreJobPricingSpecRequest $request)
    {
        $this->printingService->createPricingSpec(
            $request->validated()
        );

        return redirect()
            ->route('pricing-specs.index')
            ->with(
                'success',
                'Pricing specification created successfully.'
            );
    }

    public function update(UpdateJobPricingSpecRequest $request, $id)
    {
        $this->printingService->updatePricingSpec(
            $request->validated(),
            (int) $id
        );

        return redirect()
            ->route('pricing-specs.index')
            ->with(
                'success',
                'Pricing specification updated successfully.'
            );
    }
}
