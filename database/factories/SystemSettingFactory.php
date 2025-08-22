<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SystemSetting>
 */
class SystemSettingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'key' => fake()->unique()->slug(),
            'value' => fake()->word(),
            'type' => 'string',
            'description' => fake()->sentence(),
        ];
    }

    /**
     * Indicate that the setting is a boolean.
     */
    public function boolean(): static
    {
        return $this->state(fn (array $attributes) => [
            'value' => fake()->boolean() ? 'true' : 'false',
            'type' => 'boolean',
        ]);
    }

    /**
     * Indicate that the setting is an integer.
     */
    public function integer(): static
    {
        return $this->state(fn (array $attributes) => [
            'value' => (string) fake()->numberBetween(1, 100),
            'type' => 'integer',
        ]);
    }

    /**
     * Indicate that the setting is a decimal.
     */
    public function decimal(): static
    {
        return $this->state(fn (array $attributes) => [
            'value' => (string) fake()->randomFloat(2, 0, 100),
            'type' => 'decimal',
        ]);
    }
}