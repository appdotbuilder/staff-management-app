<?php

namespace Database\Factories;

use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PayrollRecord>
 */
class PayrollRecordFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $periodStart = fake()->dateTimeBetween('-6 months', 'now');
        $periodEnd = (clone $periodStart)->modify('+1 month')->modify('-1 day');
        
        $baseSalary = fake()->numberBetween(800, 3000);
        $overtimePay = fake()->optional(0.4)->randomFloat(2, 50, 500) ?: 0;
        $deductions = fake()->optional(0.6)->randomFloat(2, 20, 200) ?: 0;
        $grossPay = $baseSalary + $overtimePay;
        $netPay = $grossPay - $deductions;
        
        return [
            'employee_id' => Employee::factory(),
            'period_start' => $periodStart,
            'period_end' => $periodEnd,
            'base_salary' => $baseSalary,
            'overtime_pay' => $overtimePay,
            'deductions' => $deductions,
            'gross_pay' => $grossPay,
            'net_pay' => $netPay,
            'days_worked' => fake()->numberBetween(20, 31),
            'overtime_hours' => fake()->optional(0.4)->randomFloat(2, 5, 40) ?: 0,
            'notes' => fake()->optional(0.3)->sentence(),
            'status' => fake()->randomElement(['draft', 'approved', 'paid']),
        ];
    }

    /**
     * Indicate that the payroll record is approved.
     */
    public function approved(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'approved',
        ]);
    }

    /**
     * Indicate that the payroll record is paid.
     */
    public function paid(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'paid',
        ]);
    }
}