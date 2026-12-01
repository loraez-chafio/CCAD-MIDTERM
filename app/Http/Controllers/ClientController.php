<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index()
    {
        return Inertia::render('clients/index', [
            'clients' => Client::query()
                ->orderBy('client_name')
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_name' => ['required', 'string', 'max:150'],
            'company_name' => ['nullable', 'string', 'max:150'],
        ]);

        Client::create([
            'client_name' => trim(strip_tags($validated['client_name'])),
            'company_name' => isset($validated['company_name'])
                ? trim(strip_tags($validated['company_name'])) ?: null
                : null,
        ]);

        return redirect()
            ->route('clients.index')
            ->with('success', 'Client added successfully.');
    }

    public function edit(int $id)
    {
        return Inertia::render('clients/edit', [
            'client' => Client::findOrFail($id),
        ]);
    }

    public function update(Request $request, int $id)
    {
        $client = Client::findOrFail($id);

        $validated = $request->validate([
            'client_name' => ['required', 'string', 'max:150'],
            'company_name' => ['nullable', 'string', 'max:150'],
        ]);

        $client->update([
            'client_name' => trim(strip_tags($validated['client_name'])),
            'company_name' => isset($validated['company_name'])
                ? trim(strip_tags($validated['company_name'])) ?: null
                : null,
        ]);

        return redirect()
            ->route('clients.index')
            ->with('success', 'Client updated successfully.');
    }

    public function destroy(int $id)
    {
        $client = Client::findOrFail($id);

        if ($client->printJobs()->exists()) {
            return redirect()
                ->route('clients.index')
                ->with('error', 'This client cannot be deleted because they have existing print jobs.');
        }

        $client->delete();

        return redirect()
            ->route('clients.index')
            ->with('success', 'Client deleted successfully.');
    }
}
