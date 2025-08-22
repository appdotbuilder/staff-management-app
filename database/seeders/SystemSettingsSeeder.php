<?php

namespace Database\Seeders;

use App\Models\SystemSetting;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SystemSettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            [
                'key' => 'daily_wage_enabled',
                'value' => 'true',
                'type' => 'boolean',
                'description' => 'Enable daily wage calculation for payroll',
            ],
            [
                'key' => 'overtime_enabled',
                'value' => 'true',
                'type' => 'boolean',
                'description' => 'Enable overtime pay calculation',
            ],
            [
                'key' => 'attendance_enabled',
                'value' => 'false',
                'type' => 'boolean',
                'description' => 'Enable attendance tracking system',
            ],
            [
                'key' => 'deductions_enabled',
                'value' => 'true',
                'type' => 'boolean',
                'description' => 'Enable payroll deductions',
            ],
            [
                'key' => 'default_work_hours',
                'value' => '8',
                'type' => 'integer',
                'description' => 'Default work hours per day',
            ],
            [
                'key' => 'overtime_threshold',
                'value' => '8',
                'type' => 'integer',
                'description' => 'Hours after which overtime applies',
            ],
            [
                'key' => 'tax_rate',
                'value' => '0.15',
                'type' => 'decimal',
                'description' => 'Default tax rate for payroll deductions',
            ],
        ];

        foreach ($settings as $setting) {
            SystemSetting::updateOrCreate(
                ['key' => $setting['key']],
                $setting
            );
        }
    }
}