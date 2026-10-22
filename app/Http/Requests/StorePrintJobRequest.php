<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePrintJobRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'job_number' => [
                'required',
                'string',
                'max:50',
                'unique:print_jobs,job_number',
            ],

            'client_name' => [
                'required',
                'string',
                'max:150',
            ],

            'company_name' => [
                'nullable',
                'string',
                'max:150',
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
                'max:1000000',
            ],

            'page_count' => [
                'required',
                'integer',
                'min:1',
                'max:100000',
            ],

            'delivery_status' => [
                'required',
                'in:Pending,In Progress,Ready,Delivered',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'job_number.required' => 'The job number is required.',
            'job_number.unique' => 'That job number already exists.',
            'client_name.required' => 'The client name is required.',
            'print_paper_type_id.exists' => 'Select a valid paper type.',
            'job_pricing_spec_id.exists' => 'Select a valid pricing specification.',
            'quantity_copies.min' => 'Copies must be at least one.',
            'page_count.min' => 'Page count must be at least one.',
            'delivery_status.in' => 'Choose a valid delivery status.',
        ];
    }
}