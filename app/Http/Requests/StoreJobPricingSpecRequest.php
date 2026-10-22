<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreJobPricingSpecRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'color_mode' => [
                'required',
                'string',
                Rule::in([
                    'CMYK',
                    'Grayscale',
                    'cmyk',
                    'grayscale',
                    'gray',
                    'colour',
                    'color',
                ]),
            ],

            'unit_print_rate' => [
                'required',
                'numeric',
                'min:0',
                'max:99999999.99',
            ],

            'binding_fee' => [
                'required',
                'numeric',
                'min:0',
                'max:99999999.99',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'color_mode.in' => 'Color mode must be CMYK or Grayscale.',
            'unit_print_rate.min' => 'The printing rate cannot be negative.',
            'binding_fee.min' => 'The binding fee cannot be negative.',
        ];
    }
}