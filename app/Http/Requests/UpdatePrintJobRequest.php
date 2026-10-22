
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePrintJobRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('id');

        return [
            'job_number' => [
                'required',
                'string',
                'max:50',
                Rule::unique('print_jobs', 'job_number')->ignore($id),
            ],
            'client_name' => ['required', 'string', 'max:255'],
            'company_name' => ['nullable', 'string', 'max:255'],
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
            'quantity_copies' => ['required', 'integer', 'min:1'],
            'page_count' => ['required', 'integer', 'min:1'],
            'delivery_status' => [
                'required',
                'in:Pending,In Progress,Ready,Delivered',
            ],
        ];
    }
}
