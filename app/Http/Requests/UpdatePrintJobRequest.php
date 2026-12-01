<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePrintJobRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'client_id' => [
                'required',
                'integer',
                'exists:clients,id',
            ],

            'print_paper_type_id' => [
                'required',
                'integer',
                'exists:print_paper_types,id',
            ],

            'job_pricing_spec_id' => [
                'required',
                'integer',
                'exists:job_pricing_specs,id',
            ],

            'quantity_copies' => [
                'required',
                'integer',
                'min:1',
            ],

            'page_count' => [
                'required',
                'integer',
                'min:1',
            ],

            'delivery_status' => [
                'required',
                'in:Pending,In Progress,Ready,Delivered',
            ],
        ];
    }
}
