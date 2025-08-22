<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\PayrollRecord;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create some specific employees for demo
        $employees = [
            [
                'full_name' => 'Maria Rodriguez',
                'address' => '123 Oak Street, Springfield, IL 62701',
                'phone_number' => '(555) 123-4567',
                'date_of_birth' => '1985-03-15',
                'start_date' => '2023-01-15',
                'position' => 'Housekeeper',
                'monthly_salary' => 1800.00,
                'daily_wage' => 75.00,
                'overtime_rate' => 25.00,
                'status' => 'active',
            ],
            [
                'full_name' => 'James Wilson',
                'address' => '456 Maple Ave, Springfield, IL 62702',
                'phone_number' => '(555) 234-5678',
                'date_of_birth' => '1978-07-22',
                'start_date' => '2022-06-01',
                'position' => 'Security Guard',
                'monthly_salary' => 2200.00,
                'daily_wage' => 85.00,
                'overtime_rate' => 30.00,
                'status' => 'active',
            ],
            [
                'full_name' => 'Carlos Martinez',
                'address' => '789 Pine St, Springfield, IL 62703',
                'phone_number' => '(555) 345-6789',
                'date_of_birth' => '1990-11-08',
                'start_date' => '2023-03-10',
                'position' => 'Driver',
                'monthly_salary' => 2000.00,
                'daily_wage' => 80.00,
                'overtime_rate' => 28.00,
                'status' => 'active',
            ],
            [
                'full_name' => 'Susan Chen',
                'address' => '321 Elm Road, Springfield, IL 62704',
                'phone_number' => '(555) 456-7890',
                'date_of_birth' => '1982-01-30',
                'start_date' => '2022-09-15',
                'position' => 'Gardener',
                'monthly_salary' => 1600.00,
                'daily_wage' => 65.00,
                'overtime_rate' => 22.00,
                'status' => 'active',
            ],
            [
                'full_name' => 'Robert Johnson',
                'address' => '654 Cedar Lane, Springfield, IL 62705',
                'phone_number' => '(555) 567-8901',
                'date_of_birth' => '1975-12-03',
                'start_date' => '2021-11-01',
                'position' => 'Maintenance Worker',
                'monthly_salary' => 2400.00,
                'daily_wage' => 95.00,
                'overtime_rate' => 35.00,
                'status' => 'active',
            ],
        ];

        // Create the specific employees
        foreach ($employees as $employeeData) {
            $employee = Employee::create($employeeData);
            
            // Create 2-3 payroll records for each employee
            PayrollRecord::factory()
                ->count(random_int(2, 3))
                ->for($employee)
                ->create();
        }

        // Create additional random employees
        Employee::factory()
            ->count(10)
            ->has(PayrollRecord::factory()->count(random_int(1, 4)))
            ->create();
    }
}