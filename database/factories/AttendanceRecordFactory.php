<?php

namespace Database\Factories;

use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\AttendanceRecord>
 */
class AttendanceRecordFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $clockIn = fake()->optional(0.9)->time('H:i', '09:00');
        $clockOut = $clockIn ? fake()->optional(0.85)->time('H:i', '18:00') : null;
        
        $regularHours = 8;
        $overtimeHours = 0;
        
        if ($clockIn && $clockOut) {
            $startTime = strtotime($clockIn);
            $endTime = strtotime($clockOut);
            $totalHours = ($endTime - $startTime) / 3600;
            
            if ($totalHours > 8) {
                $regularHours = 8;
                $overtimeHours = $totalHours - 8;
            } else {
                $regularHours = $totalHours;
            }
        }

        return [
            'employee_id' => Employee::factory(),
            'date' => fake()->dateTimeBetween('-30 days', 'now'),
            'clock_in' => $clockIn,
            'clock_out' => $clockOut,
            'regular_hours' => $regularHours,
            'overtime_hours' => $overtimeHours,
            'status' => fake()->randomElement(['present', 'absent', 'late', 'half_day']),
            'notes' => fake()->optional(0.2)->sentence(),
        ];
    }

    /**
     * Indicate that the employee was present.
     */
    public function present(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'present',
            'clock_in' => fake()->time('H:i', '09:00'),
            'clock_out' => fake()->time('H:i', '17:30'),
        ]);
    }

    /**
     * Indicate that the employee was absent.
     */
    public function absent(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'absent',
            'clock_in' => null,
            'clock_out' => null,
            'regular_hours' => 0,
            'overtime_hours' => 0,
        ]);
    }
}