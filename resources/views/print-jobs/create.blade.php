<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Printing Job</title>
</head>
<body>
    <h1>Create Printing Job Order</h1>

    @if ($errors->any())
        <div>
            <strong>Please correct the following errors:</strong>
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('print-jobs.store') }}" method="POST">
        @csrf

        <p>
            <label>Job Number</label><br>
            <input type="text" name="job_number"
                   value="{{ old('job_number') }}" required maxlength="50">
        </p>

        <p>
            <label>Client Name</label><br>
            <input type="text" name="client_name"
                   value="{{ old('client_name') }}" required maxlength="150">
        </p>

        <p>
            <label>Company Name</label><br>
            <input type="text" name="company_name"
                   value="{{ old('company_name') }}" maxlength="150">
        </p>

        <p>
            <label>Paper Type</label><br>
            <select name="print_paper_type_id" required>
                <option value="">Select paper type</option>
                @foreach ($paperTypes as $paper)
                    <option value="{{ $paper->id }}"
                        @selected(old('print_paper_type_id') == $paper->id)>
                        {{ $paper->name }}
                    </option>
                @endforeach
            </select>
        </p>

        <p>
            <label>Pricing Specification</label><br>
            <select name="job_pricing_spec_id" required>
                <option value="">Select pricing</option>
                @foreach ($pricingSpecs as $spec)
                    <option value="{{ $spec->id }}"
                        @selected(old('job_pricing_spec_id') == $spec->id)>
                        {{ $spec->color_mode }}
                        — ₱{{ number_format($spec->unit_print_rate, 2) }} per page
                        — Binding ₱{{ number_format($spec->binding_fee, 2) }}
                    </option>
                @endforeach
            </select>
        </p>

        <p>
            <label>Quantity of Copies</label><br>
            <input type="number" name="quantity_copies"
                   min="1" value="{{ old('quantity_copies', 1) }}" required>
        </p>

        <p>
            <label>Page Count</label><br>
            <input type="number" name="page_count"
                   min="1" value="{{ old('page_count', 1) }}" required>
        </p>

        <p>
            <label>Delivery Status</label><br>
            <select name="delivery_status" required>
                @foreach (['Pending', 'In Progress', 'Ready', 'Delivered'] as $status)
                    <option value="{{ $status }}"
                        @selected(old('delivery_status', 'Pending') === $status)>
                        {{ $status }}
                    </option>
                @endforeach
            </select>
        </p>

        <button type="submit">Save Printing Job</button>
        <a href="{{ route('print-jobs.index') }}">Cancel</a>
    </form>
</body>
</html>
