<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePayrollRecordRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'employee_id' => 'required|exists:employees,id',
            'period_start' => 'required|date',
            'period_end' => 'required|date|after_or_equal:period_start',
            'base_salary' => 'required|numeric|min:0',
            'overtime_pay' => 'nullable|numeric|min:0',
            'deductions' => 'nullable|numeric|min:0',
            'days_worked' => 'required|integer|min:0|max:31',
            'overtime_hours' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
            'status' => 'required|in:draft,approved,paid',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'employee_id.required' => 'Employee selection is required.',
            'employee_id.exists' => 'Selected employee does not exist.',
            'period_start.required' => 'Period start date is required.',
            'period_end.required' => 'Period end date is required.',
            'period_end.after_or_equal' => 'Period end date must be after or equal to start date.',
            'base_salary.required' => 'Base salary is required.',
            'base_salary.numeric' => 'Base salary must be a valid number.',
            'days_worked.required' => 'Days worked is required.',
            'days_worked.max' => 'Days worked cannot exceed 31 days.',
        ];
    }
}