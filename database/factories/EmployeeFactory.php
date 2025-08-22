<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $positions = [
            'Housekeeper',
            'Security Guard', 
            'Driver',
            'Gardener',
            'Cook',
            'Cleaner',
            'Maintenance Worker',
            'Caretaker'
        ];

        return [
            'full_name' => fake()->name(),
            'address' => fake()->address(),
            'phone_number' => fake()->phoneNumber(),
            'date_of_birth' => fake()->dateTimeBetween('-65 years', '-18 years'),
            'start_date' => fake()->dateTimeBetween('-2 years', 'now'),
            'position' => fake()->randomElement($positions),
            'monthly_salary' => fake()->numberBetween(800, 3000),
            'daily_wage' => fake()->optional(0.3)->randomFloat(2, 25, 100),
            'overtime_rate' => fake()->optional(0.4)->randomFloat(2, 15, 50),
            'status' => fake()->randomElement(['active', 'inactive']),
        ];
    }

    /**
     * Indicate that the employee is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
        ]);
    }

    /**
     * Indicate that the employee is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'inactive',
        ]);
    }
}