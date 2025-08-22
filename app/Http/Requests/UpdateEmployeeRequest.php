<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEmployeeRequest extends FormRequest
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
            'full_name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone_number' => 'required|string|max:20',
            'date_of_birth' => 'required|date|before:today',
            'start_date' => 'required|date',
            'position' => 'required|string|max:255',
            'monthly_salary' => 'required|numeric|min:0',
            'daily_wage' => 'nullable|numeric|min:0',
            'overtime_rate' => 'nullable|numeric|min:0',
            'status' => 'required|in:active,inactive',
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
            'full_name.required' => 'Employee full name is required.',
            'address.required' => 'Employee address is required.',
            'phone_number.required' => 'Phone number is required.',
            'date_of_birth.required' => 'Date of birth is required.',
            'date_of_birth.before' => 'Date of birth must be before today.',
            'start_date.required' => 'Start date is required.',
            'position.required' => 'Position is required.',
            'monthly_salary.required' => 'Monthly salary is required.',
            'monthly_salary.numeric' => 'Monthly salary must be a valid number.',
            'monthly_salary.min' => 'Monthly salary cannot be negative.',
        ];
    }
}