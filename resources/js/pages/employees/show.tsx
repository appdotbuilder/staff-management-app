import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import Heading from '@/components/heading';

interface Employee {
    id: number;
    full_name: string;
    address: string;
    phone_number: string;
    date_of_birth: string;
    start_date: string;
    position: string;
    monthly_salary: string;
    daily_wage: string | null;
    overtime_rate: string | null;
    status: string;
    created_at: string;
    payroll_records: PayrollRecord[];
    attendance_records: AttendanceRecord[];
}

interface PayrollRecord {
    id: number;
    period_start: string;
    period_end: string;
    base_salary: string;
    overtime_pay: string;
    deductions: string;
    gross_pay: string;
    net_pay: string;
    days_worked: number;
    overtime_hours: string;
    status: string;
}

interface AttendanceRecord {
    id: number;
    date: string;
    clock_in: string | null;
    clock_out: string | null;
    regular_hours: string;
    overtime_hours: string;
    status: string;
}

interface Props {
    employee: Employee;
    [key: string]: unknown;
}

export default function ShowEmployee({ employee }: Props) {
    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete ${employee.full_name}? This action cannot be undone.`)) {
            router.delete(route('employees.destroy', employee.id));
        }
    };

    return (
        <AppShell>
            <Head title={employee.full_name} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <Link href={route('employees.index')} className="text-blue-600 hover:text-blue-900 text-sm mb-2 inline-block">
                            ← Back to Employees
                        </Link>
                        <Heading title={`👤 ${employee.full_name}`} />
                    </div>
                    <div className="space-x-2">
                        <Link href={route('employees.edit', employee.id)}>
                            <Button variant="outline">Edit Employee</Button>
                        </Link>
                        <Button variant="destructive" onClick={handleDelete}>
                            Delete Employee
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Employee Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Personal Information */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                                    <p className="mt-1 text-sm text-gray-900">{employee.full_name}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Phone Number</label>
                                    <p className="mt-1 text-sm text-gray-900">{employee.phone_number}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                                    <p className="mt-1 text-sm text-gray-900">
                                        {new Date(employee.date_of_birth).toLocaleDateString()}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Address</label>
                                    <p className="mt-1 text-sm text-gray-900">{employee.address}</p>
                                </div>
                            </div>
                        </div>

                        {/* Employment Information */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Employment Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Position</label>
                                    <p className="mt-1 text-sm text-gray-900">{employee.position}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Start Date</label>
                                    <p className="mt-1 text-sm text-gray-900">
                                        {new Date(employee.start_date).toLocaleDateString()}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Status</label>
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${
                                        employee.status === 'active'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {employee.status}
                                    </span>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Monthly Salary</label>
                                    <p className="mt-1 text-sm text-gray-900">
                                        ${parseFloat(employee.monthly_salary).toLocaleString()}
                                    </p>
                                </div>
                                {employee.daily_wage && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Daily Wage</label>
                                        <p className="mt-1 text-sm text-gray-900">
                                            ${parseFloat(employee.daily_wage).toLocaleString()}
                                        </p>
                                    </div>
                                )}
                                {employee.overtime_rate && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Overtime Rate</label>
                                        <p className="mt-1 text-sm text-gray-900">
                                            ${parseFloat(employee.overtime_rate).toLocaleString()}/hour
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Payroll Records */}
                        <div className="bg-white rounded-lg shadow">
                            <div className="p-6 border-b">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-lg font-medium text-gray-900">💰 Recent Payroll Records</h3>
                                    <Link href={route('payroll.create')} className="text-blue-600 hover:text-blue-900 text-sm">
                                        Create Payroll →
                                    </Link>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                {employee.payroll_records && employee.payroll_records.length > 0 ? (
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Period
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Days Worked
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Net Pay
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Status
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {employee.payroll_records.map((record) => (
                                                <tr key={record.id}>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {new Date(record.period_start).toLocaleDateString()} - {new Date(record.period_end).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {record.days_worked} days
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                                                        ${parseFloat(record.net_pay).toLocaleString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                            record.status === 'paid'
                                                                ? 'bg-green-100 text-green-800'
                                                                : record.status === 'approved'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : 'bg-gray-100 text-gray-800'
                                                        }`}>
                                                            {record.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="p-8 text-center text-gray-500">
                                        <div className="text-4xl mb-2">💵</div>
                                        <p>No payroll records yet</p>
                                        <Link href={route('payroll.create')} className="text-blue-600 hover:text-blue-900 text-sm">
                                            Create first payroll record →
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">📊 Quick Stats</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Employment Duration</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {Math.floor((new Date().getTime() - new Date(employee.start_date).getTime()) / (1000 * 60 * 60 * 24 * 30))} months
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Total Payroll Records</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {employee.payroll_records ? employee.payroll_records.length : 0}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Total Earned</p>
                                    <p className="text-2xl font-bold text-green-600">
                                        ${employee.payroll_records ? 
                                            employee.payroll_records.reduce((sum, record) => sum + parseFloat(record.net_pay), 0).toLocaleString()
                                            : '0'
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">🚀 Quick Actions</h3>
                            <div className="space-y-2">
                                <Link href={route('payroll.create')} className="block">
                                    <Button className="w-full">Create Payroll Record</Button>
                                </Link>
                                <Link href={route('employees.edit', employee.id)} className="block">
                                    <Button variant="outline" className="w-full">Edit Employee</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}