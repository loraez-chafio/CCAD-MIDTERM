<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Pricing Specification</title>
</head>
<body>
    <h1>Edit Pricing Specification #{{ $spec->id }}</h1>

    @if ($errors->any())
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    @endif

    <form action="{{ route('pricing-specs.update', $spec->id) }}" method="POST">
        @csrf
        @method('PUT')

        <p>
            <label>Color Mode</label><br>
            <select name="color_mode" required>
                <option value="CMYK"
                    @selected(old('color_mode', $spec->color_mode) === 'CMYK')>
                    CMYK
                </option>
                <option value="Grayscale"
                    @selected(old('color_mode', $spec->color_mode) === 'Grayscale')>
                    Grayscale
                </option>
            </select>
        </p>

        <p>
            <label>Unit Print Rate</label><br>
            <input type="number" name="unit_print_rate" min="0" step="0.01"
                   value="{{ old('unit_print_rate', $spec->unit_print_rate) }}" required>
        </p>

        <p>
            <label>Binding Fee</label><br>
            <input type="number" name="binding_fee" min="0" step="0.01"
                   value="{{ old('binding_fee', $spec->binding_fee) }}" required>
        </p>

        <button type="submit">Update Pricing</button>
        <a href="{{ route('pricing-specs.index') }}">Cancel</a>
    </form>
</body>
</html>