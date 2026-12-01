<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreJobPricingSpecRequest;
use App\Http\Requests\UpdateJobPricingSpecRequest;
use App\Models\JobPricingSpec;
use App\Services\PrintingService;
use Inertia\Inertia;

class JobPricingSpecController extends Controller
{
    public function __construct(
        private PrintingService $printingService
    ) {
    }

    public function index()
    {
        $pricingSpecs = JobPricingSpec::withCount('printJobs')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('pricing-specs/index', [
            'pricingSpecs' => $pricingSpecs,
        ]);
    }

    public function create()
    {
        return Inertia::render('pricing-specs/create');
    }

    public function edit($id)
    {
        $spec = JobPricingSpec::findOrFail($id);

        return Inertia::render('pricing-specs/edit', [
            'spec' => $spec,
        ]);
    }

    public function store(StoreJobPricingSpecRequest $request)
    {
        $this->printingService->createPricingSpec(
            $request->validated()
        );

        return redirect()
            ->route('pricing-specs.index')
            ->with('success', 'Pricing specification created successfully.');
    }

    public function update(UpdateJobPricingSpecRequest $request, $id)
    {
        $this->printingService->updatePricingSpec(
            $request->validated(),
            (int) $id
        );

        return redirect()
            ->route('pricing-specs.index')
            ->with('success', 'Pricing specification updated successfully.');
    }

    public function destroy($id)
    {
        $spec = JobPricingSpec::findOrFail($id);

        if ($spec->printJobs()->exists()) {
            return redirect()
                ->route('pricing-specs.index')
                ->with(
                    'error',
                    'This pricing specification cannot be deleted because it is being used by existing printing jobs.'
                );
        }

        $spec->delete();

        return redirect()
            ->route('pricing-specs.index')
            ->with('success', 'Pricing specification deleted successfully.');
    }
}
