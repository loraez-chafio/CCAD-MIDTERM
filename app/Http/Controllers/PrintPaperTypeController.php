<?php

namespace App\Http\Controllers;

use App\Models\PrintPaperType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PrintPaperTypeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('paper-types/index', [
            'paperTypes' => PrintPaperType::latest()->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('paper-types/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'gsm' => ['required', 'integer', 'min:1', 'max:1000'],
            'paper_size' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_available' => ['required', 'boolean'],
        ]);

        $exists = PrintPaperType::where('name', $validated['name'])
            ->where('gsm', $validated['gsm'])
            ->where('paper_size', $validated['paper_size'])
            ->exists();

        if ($exists) {
            return back()->withErrors([
                'name' => 'This paper type with the same GSM and size already exists.',
            ])->withInput();
        }

        PrintPaperType::create($validated);

        return redirect()
            ->route('paper-types.index')
            ->with('success', 'Paper type added successfully.');
    }

    public function edit(PrintPaperType $paperType): Response
    {
        return Inertia::render('paper-types/edit', [
            'paperType' => $paperType,
        ]);
    }

    public function update(Request $request, PrintPaperType $paperType): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'gsm' => ['required', 'integer', 'min:1', 'max:1000'],
            'paper_size' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_available' => ['required', 'boolean'],
        ]);

        $exists = PrintPaperType::where('name', $validated['name'])
            ->where('gsm', $validated['gsm'])
            ->where('paper_size', $validated['paper_size'])
            ->where('id', '!=', $paperType->id)
            ->exists();

        if ($exists) {
            return back()->withErrors([
                'name' => 'Another paper type with the same GSM and size already exists.',
            ])->withInput();
        }

        $paperType->update($validated);

        return redirect()
            ->route('paper-types.index')
            ->with('success', 'Paper type updated successfully.');
    }

    public function destroy(PrintPaperType $paperType): RedirectResponse
    {
        if ($paperType->printJobs()->exists()) {
            return redirect()
                ->route('paper-types.index')
                ->with('error', 'This paper type cannot be deleted because it is used by existing print jobs.');
        }

        $paperType->delete();

        return redirect()
            ->route('paper-types.index')
            ->with('success', 'Paper type deleted successfully.');
    }
}
