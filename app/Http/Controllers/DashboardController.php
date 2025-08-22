<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\PayrollRecord;
use App\Models\AttendanceRecord;
use App\Models\SystemSetting;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index()
    {
        // Get dashboard statistics
        $totalEmployees = Employee::count();
        $activeEmployees = Employee::active()->count();
        $inactiveEmployees = Employee::where('status', 'inactive')->count();
        
        $startOfMonth = now()->startOfMonth();
        $endOfMonth = now()->endOfMonth();
        $monthlyPayrollTotal = PayrollRecord::whereBetween('period_start', [$startOfMonth, $endOfMonth])
            ->sum('net_pay');
        
        $recentEmployees = Employee::latest()->take(5)->get();
        $recentPayrollRecords = PayrollRecord::with('employee')->latest()->take(5)->get();
        
        // Get system settings for feature toggles
        $settings = [
            'daily_wage_enabled' => SystemSetting::getValue('daily_wage_enabled', false),
            'overtime_enabled' => SystemSetting::getValue('overtime_enabled', false),
            'attendance_enabled' => SystemSetting::getValue('attendance_enabled', false),
            'deductions_enabled' => SystemSetting::getValue('deductions_enabled', true),
        ];
        
        return Inertia::render('dashboard', [
            'stats' => [
                'totalEmployees' => $totalEmployees,
                'activeEmployees' => $activeEmployees,
                'inactiveEmployees' => $inactiveEmployees,
                'monthlyPayrollTotal' => $monthlyPayrollTotal,
            ],
            'recentEmployees' => $recentEmployees,
            'recentPayrollRecords' => $recentPayrollRecords,
            'settings' => $settings,
        ]);
    }
}