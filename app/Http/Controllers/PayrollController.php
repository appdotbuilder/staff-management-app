<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePayrollRecordRequest;
use App\Models\Employee;
use App\Models\PayrollRecord;
use App\Models\SystemSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PayrollController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $payrollRecords = PayrollRecord::with('employee')->latest()->paginate(15);
        
        return Inertia::render('payroll/index', [
            'payrollRecords' => $payrollRecords
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $employees = Employee::active()->get();
        
        return Inertia::render('payroll/create', [
            'employees' => $employees
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePayrollRecordRequest $request)
    {
        $data = $request->validated();
        
        // Calculate gross and net pay
        $grossPay = $data['base_salary'] + ($data['overtime_pay'] ?? 0);
        $netPay = $grossPay - ($data['deductions'] ?? 0);
        
        $data['gross_pay'] = $grossPay;
        $data['net_pay'] = $netPay;
        
        $payrollRecord = PayrollRecord::create($data);

        return redirect()->route('payroll.show', $payrollRecord)
            ->with('success', 'Payroll record created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(PayrollRecord $payrollRecord)
    {
        $payrollRecord->load('employee');
        
        return Inertia::render('payroll/show', [
            'payrollRecord' => $payrollRecord
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(PayrollRecord $payrollRecord)
    {
        $employees = Employee::active()->get();
        $payrollRecord->load('employee');
        
        return Inertia::render('payroll/edit', [
            'payrollRecord' => $payrollRecord,
            'employees' => $employees
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StorePayrollRecordRequest $request, PayrollRecord $payrollRecord)
    {
        $data = $request->validated();
        
        // Calculate gross and net pay
        $grossPay = $data['base_salary'] + ($data['overtime_pay'] ?? 0);
        $netPay = $grossPay - ($data['deductions'] ?? 0);
        
        $data['gross_pay'] = $grossPay;
        $data['net_pay'] = $netPay;
        
        $payrollRecord->update($data);

        return redirect()->route('payroll.show', $payrollRecord)
            ->with('success', 'Payroll record updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(PayrollRecord $payrollRecord)
    {
        $payrollRecord->delete();

        return redirect()->route('payroll.index')
            ->with('success', 'Payroll record deleted successfully.');
    }
}