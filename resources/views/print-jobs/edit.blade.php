<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Printing Job</title>
</head>
<body>
    <h1>Edit Printing Job: {{ $job->job_number }}</h1>

    @if ($errors->any())
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    @endif

    <form action="{{ route('print-jobs.update', $job->id) }}" method="POST">
        @csrf
        @method('PUT')

        <p>
            <label>Job Number</label><br>
            <input name="job_number" required maxlength="50"
                   value="{{ old('job_number', $job->job_number) }}">
        </p>

        <p>
            <label>Client Name</label><br>
            <input name="client_name" required maxlength="150"
                   value="{{ old('client_name', $job->client->client_name) }}">
        </p>

        <p>
            <label>Company Name</label><br>
            <input name="company_name" maxlength="150"
                   value="{{ old('company_name', $job->client->company_name) }}">
        </p>

        <p>
            <label>Paper Type</label><br>
            <select name="print_paper_type_id" required>
                @foreach ($paperTypes as $paper)
                    <option value="{{ $paper->id }}"
                        @selected(old('print_paper_type_id', $job->print_paper_type_id) == $paper->id)>
                        {{ $paper->name }}
                    </option>
                @endforeach
            </select>
        </p>

        <p>
            <label>Pricing Specification</label><br>
            <select name="job_pricing_spec_id" required>
                @foreach ($pricingSpecs as $spec)
                    <option value="{{ $spec->id }}"
                        @selected(old('job_pricing_spec_id', $job->job_pricing_spec_id) == $spec->id)>
                        {{ $spec->color_mode }} —
                        ₱{{ number_format($spec->unit_print_rate, 2) }} per page
                    </option>
                @endforeach
            </select>
        </p>

        <p>
            <label>Quantity</label><br>
            <input type="number" name="quantity_copies" min="1" required
                   value="{{ old('quantity_copies', $job->quantity_copies) }}">
        </p>

        <p>
            <label>Page Count</label><br>
            <input type="number" name="page_count" min="1" required
                   value="{{ old('page_count', $job->page_count) }}">
        </p>

        <p>
            <label>Delivery Status</label><br>
            <select name="delivery_status" required>
                @foreach (['Pending', 'In Progress', 'Ready', 'Delivered'] as $status)
                    <option value="{{ $status }}"
                        @selected(old('delivery_status', $job->delivery?->delivery_status ?? 'Pending') === $status)>
                        {{ $status }}
                    </option>
                @endforeach
            </select>
        </p>

        <button type="submit">Update Printing Job</button>
        <a href="{{ route('print-jobs.index') }}">Cancel</a>
    </form>
</body>
</html>