
@extends('layouts.app')

@section('title', 'Pricing Specifications')

@section('content')
<div class="panel">
    <h1>Pricing Specifications</h1>
    <p class="muted">Manage printing rates, color modes, and binding fees.</p>

    <a class="btn" href="{{ route('pricing-specs.create') }}">
        + Add Pricing Specification
    </a>

    @if ($pricingSpecs->count())
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Color Mode</th>
                    <th>Unit Print Rate</th>
                    <th>Binding Fee</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($pricingSpecs as $spec)
                    <tr>
                        <td>{{ $spec->id }}</td>
                        <td>{{ $spec->color_mode }}</td>
                        <td>₱{{ number_format($spec->unit_print_rate, 2) }}</td>
                        <td>₱{{ number_format($spec->binding_fee, 2) }}</td>
                        <td>
                            <a href="{{ route('pricing-specs.edit', $spec->id) }}">
                                Edit
                            </a>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        {{ $pricingSpecs->links() }}
    @else
        <p class="muted">No pricing specifications have been created yet.</p>
    @endif
</div>
@endsection
