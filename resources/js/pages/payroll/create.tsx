import React, { FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';

interface Employee {
    id: number;
    full_name: string;
    position: string;
    monthly_salary: string;
    daily_wage: string | null;
    overtime_rate: string | null;
}

interface PayrollFormData {
    employee_id: string;
    period_start: string;
    period_end: string;
    base_salary: string;
    overtime_pay: string;
    deductions: string;
    days_worked: string;
    overtime_hours: string;
    notes: string;
    status: string;
    [key: string]: string;
}

interface Props {
    employees: Employee[];
    [key: string]: unknown;
}

export default function CreatePayroll({ employees }: Props) {
    const { data, setData, post, processing, errors } = useForm<PayrollFormData>({
        employee_id: '',
        period_start: '',
        period_end: '',
        base_salary: '',
        overtime_pay: '0',
        deductions: '0',
        days_worked: '30',
        overtime_hours: '0',
        notes: '',
        status: 'draft',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('payroll.store'));
    };

    const handleEmployeeChange = (employeeId: string) => {
        setData('employee_id', employeeId);
        
        // Auto-fill salary based on selected employee
        const employee = employees.find(emp => emp.id.toString() === employeeId);
        if (employee) {
            setData(data => ({
                ...data,
                employee_id: employeeId,
                base_salary: employee.monthly_salary
            }));
        }
    };

    const calculateOvertimePay = () => {
        const employee = employees.find(emp => emp.id.toString() === data.employee_id);
        if (employee && employee.overtime_rate && data.overtime_hours) {
            const overtimeRate = parseFloat(employee.overtime_rate);
            const overtimeHours = parseFloat(data.overtime_hours);
            const overtimePay = (overtimeRate * overtimeHours).toFixed(2);
            setData('overtime_pay', overtimePay);
        }
    };

    // Auto-calculate period end date (end of month)
    const handlePeriodStartChange = (date: string) => {
        setData('period_start', date);
        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);
            setData(data => ({
                ...data,
                period_start: date,
                period_end: endDate.toISOString().split('T')[0]
            }));
        }
    };

    const grossPay = parseFloat(data.base_salary || '0') + parseFloat(data.overtime_pay || '0');
    const netPay = grossPay - parseFloat(data.deductions || '0');

    return (
        <AppShell>
            <Head title="Create Payroll Record" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Heading title="💵 Create Payroll Record" />
                    <Link href={route('payroll.index')}>
                        <Button variant="outline">Back to Payroll</Button>
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium text-gray-900">Employee & Period</h3>
                                
                                <div>
                                    <Label htmlFor="employee_id">Employee</Label>
                                    <select
                                        id="employee_id"
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.employee_id}
                                        onChange={(e) => handleEmployeeChange(e.target.value)}
                                        required
                                    >
                                        <option value="">Select employee</option>
                                        {employees.map((employee) => (
                                            <option key={employee.id} value={employee.id.toString()}>
                                                {employee.full_name} - {employee.position}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.employee_id} />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="period_start">Period Start</Label>
                                        <Input
                                            id="period_start"
                                            type="date"
                                            value={data.period_start}
                                            onChange={(e) => handlePeriodStartChange(e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.period_start} />
                                    </div>

                                    <div>
                                        <Label htmlFor="period_end">Period End</Label>
                                        <Input
                                            id="period_end"
                                            type="date"
                                            value={data.period_end}
                                            onChange={(e) => setData('period_end', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.period_end} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="days_worked">Days Worked</Label>
                                        <Input
                                            id="days_worked"
                                            type="number"
                                            min="0"
                                            max="31"
                                            value={data.days_worked}
                                            onChange={(e) => setData('days_worked', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.days_worked} />
                                    </div>

                                    <div>
                                        <Label htmlFor="overtime_hours">Overtime Hours</Label>
                                        <div className="flex">
                                            <Input
                                                id="overtime_hours"
                                                type="number"
                                                step="0.5"
                                                min="0"
                                                value={data.overtime_hours}
                                                onChange={(e) => setData('overtime_hours', e.target.value)}
                                                onBlur={calculateOvertimePay}
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="ml-2"
                                                onClick={calculateOvertimePay}
                                            >
                                                Calculate
                                            </Button>
                                        </div>
                                        <InputError message={errors.overtime_hours} />
                                    </div>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium text-gray-900">Pay Details</h3>
                                
                                <div>
                                    <Label htmlFor="base_salary">Base Salary ($)</Label>
                                    <Input
                                        id="base_salary"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.base_salary}
                                        onChange={(e) => setData('base_salary', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.base_salary} />
                                </div>

                                <div>
                                    <Label htmlFor="overtime_pay">Overtime Pay ($)</Label>
                                    <Input
                                        id="overtime_pay"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.overtime_pay}
                                        onChange={(e) => setData('overtime_pay', e.target.value)}
                                    />
                                    <InputError message={errors.overtime_pay} />
                                </div>

                                <div>
                                    <Label htmlFor="deductions">Deductions ($)</Label>
                                    <Input
                                        id="deductions"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.deductions}
                                        onChange={(e) => setData('deductions', e.target.value)}
                                    />
                                    <InputError message={errors.deductions} />
                                </div>

                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <select
                                        id="status"
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                    >
                                        <option value="draft">Draft</option>
                                        <option value="approved">Approved</option>
                                        <option value="paid">Paid</option>
                                    </select>
                                    <InputError message={errors.status} />
                                </div>

                                <div>
                                    <Label htmlFor="notes">Notes</Label>
                                    <Textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows={3}
                                        placeholder="Optional notes about this payroll record"
                                    />
                                    <InputError message={errors.notes} />
                                </div>
                            </div>
                        </div>

                        {/* Pay Summary */}
                        <div className="bg-gray-50 rounded-lg p-6 border">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">💰 Pay Summary</h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                                <div>
                                    <p className="text-sm text-gray-500">Base Salary</p>
                                    <p className="text-xl font-bold text-gray-900">
                                        ${parseFloat(data.base_salary || '0').toLocaleString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Overtime Pay</p>
                                    <p className="text-xl font-bold text-blue-600">
                                        +${parseFloat(data.overtime_pay || '0').toLocaleString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Deductions</p>
                                    <p className="text-xl font-bold text-red-600">
                                        -${parseFloat(data.deductions || '0').toLocaleString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Net Pay</p>
                                    <p className="text-2xl font-bold text-green-600">
                                        ${netPay.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end space-x-4">
                            <Link href={route('payroll.index')}>
                                <Button variant="outline" type="button">Cancel</Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Creating...' : 'Create Payroll Record'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppShell>
    );
}