<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePrintJobRequest;
use App\Http\Requests\UpdatePrintJobRequest;
use App\Models\Client;
use App\Models\JobPricingSpec;
use App\Models\PrintJob;
use App\Models\PrintPaperType;
use App\Services\PrintingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use InvalidArgumentException;
use Inertia\Inertia;
use Inertia\Response;

class PrintJobController extends Controller
{
    public function __construct(
        private PrintingService $printingService
    ) {
    }

    public function index(Request $request): Response
    {
        $status = $request->query('status');

        $allowedStatuses = [
            'Pending',
            'In Progress',
            'Ready',
            'Delivered',
        ];

        if (!in_array($status, $allowedStatuses, true)) {
            $status = null;
        }

        $query = PrintJob::with([
            'client',
            'printPaperType',
            'jobPricingSpec',
            'delivery',
        ]);

        if ($status !== null) {
            $query->whereHas('delivery', function ($deliveryQuery) use ($status) {
                $deliveryQuery->where('delivery_status', $status);
            });
        }

        $jobs = $query->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('print-jobs/index', [
            'jobs' => $jobs,
            'filters' => [
                'status' => $status,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('print-jobs/create', [
            'clients' => Client::orderBy('client_name')
                ->get(['id', 'client_name', 'company_name']),

            'paperTypes' => PrintPaperType::orderBy('name')->get(),

            'pricingSpecs' => JobPricingSpec::orderBy('id')->get(),
        ]);
    }

    public function store(StorePrintJobRequest $request): RedirectResponse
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
        $job = PrintJob::with([
            'client',
            'printPaperType',
            'jobPricingSpec',
            'delivery',
        ])->findOrFail($id);

        // Prevent opening the edit page for delivered jobs.
        if (
            strtolower(trim((string) $job->delivery?->delivery_status))
            === 'delivered'
        ) {
            return redirect()
                ->route('print-jobs.index')
                ->with('error', 'This print job has already been delivered and can no longer be edited.');
        }

        return Inertia::render('print-jobs/edit', [
            'job' => $job,

            'clients' => Client::orderBy('client_name')
                ->get(['id', 'client_name', 'company_name']),

            'paperTypes' => PrintPaperType::orderBy('name')->get(),

            'pricingSpecs' => JobPricingSpec::orderBy('id')->get(),
        ]);
    }

    public function update(
        UpdatePrintJobRequest $request,
        $id
    ): RedirectResponse {
        try {
            $this->printingService->updatePrintJob(
                $request->validated(),
                (int) $id
            );
        } catch (InvalidArgumentException $exception) {
            return back()->withErrors([
                'delivery_status' => $exception->getMessage(),
            ]);
        }

        return redirect()
            ->route('print-jobs.index')
            ->with('success', 'Printing job updated successfully.');
    }

    public function destroy($id): RedirectResponse
    {
        $job = PrintJob::findOrFail($id);

        $job->delete();

        return redirect()
            ->route('print-jobs.index')
            ->with('success', 'Printing job deleted successfully.');
    }
}
