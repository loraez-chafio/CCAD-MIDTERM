
@extends('layouts.app')

@section('title', 'Print Jobs')

@section('content')
<div class="panel">
    <h1>Print Jobs</h1>
    <p class="muted">Manage customer printing orders and delivery status.</p>

    <a class="btn" href="{{ route('print-jobs.create') }}">
        + Create Print Job
    </a>

    @if ($jobs->count())
        <table>
            <thead>
                <tr>
                    <th>Job Number</th>
                    <th>Client</th>
                    <th>Paper Type</th>
                    <th>Quantity</th>
                    <th>Delivery Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($jobs as $job)
                    <tr>
                        <td>{{ $job->job_number }}</td>
                        <td>{{ $job->client->client_name ?? 'N/A' }}</td>
                        <td>{{ $job->printPaperType->name ?? 'N/A' }}</td>
                        <td>{{ $job->quantity_copies }}</td>
                        <td>{{ $job->delivery->delivery_status ?? 'Pending' }}</td>
                        <td>
                            <a href="{{ route('print-jobs.edit', $job->id) }}">
                                Edit
                            </a>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        {{ $jobs->links() }}
    @else
        <p class="muted">No print jobs have been created yet.</p>
    @endif
</div>
@endsection
