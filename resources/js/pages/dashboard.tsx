import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import Heading from '@/components/heading';

interface Employee {
    id: number;
    full_name: string;
    position: string;
    status: string;
    created_at: string;
}

interface PayrollRecord {
    id: number;
    net_pay: string;
    period_start: string;
    period_end: string;
    employee: {
        full_name: string;
    };
}

interface Props {
    stats: {
        totalEmployees: number;
        activeEmployees: number;
        inactiveEmployees: number;
        monthlyPayrollTotal: string;
    };
    recentEmployees: Employee[];
    recentPayrollRecords: PayrollRecord[];
    settings: {
        daily_wage_enabled: boolean;
        overtime_enabled: boolean;
        attendance_enabled: boolean;
        deductions_enabled: boolean;
    };
    [key: string]: unknown;
}

export default function Dashboard({ stats, recentEmployees, recentPayrollRecords, settings }: Props) {
    return (
        <AppShell>
            <Head title="Dashboard" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Heading title="📊 Staff Management Dashboard" />
                    <Link href={route('employees.create')}>
                        <Button>Add Employee</Button>
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <span className="text-lg">👥</span>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Total Employees</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalEmployees}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                    <span className="text-lg">✅</span>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Active Staff</p>
                                <p className="text-2xl font-bold text-green-600">{stats.activeEmployees}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                                    <span className="text-lg">⏸️</span>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Inactive Staff</p>
                                <p className="text-2xl font-bold text-red-600">{stats.inactiveEmployees}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                                    <span className="text-lg">💰</span>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Monthly Payroll</p>
                                <p className="text-2xl font-bold text-yellow-600">${parseFloat(stats.monthlyPayrollTotal || '0').toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">🚀 Quick Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href={route('employees.create')}>
                            <Button className="w-full h-16 text-left flex flex-col items-start justify-center">
                                <span className="font-medium">👤 Add Employee</span>
                                <span className="text-sm opacity-75">Register new staff member</span>
                            </Button>
                        </Link>
                        
                        <Link href={route('payroll.create')}>
                            <Button variant="outline" className="w-full h-16 text-left flex flex-col items-start justify-center">
                                <span className="font-medium">💵 Create Payroll</span>
                                <span className="text-sm opacity-75">Process monthly salaries</span>
                            </Button>
                        </Link>
                        
                        <Link href={route('employees.index')}>
                            <Button variant="outline" className="w-full h-16 text-left flex flex-col items-start justify-center">
                                <span className="font-medium">📋 View All Staff</span>
                                <span className="text-sm opacity-75">Manage employee records</span>
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Employees */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-medium text-gray-900">👥 Recent Employees</h3>
                                <Link href={route('employees.index')} className="text-blue-600 hover:text-blue-900 text-sm">
                                    View all →
                                </Link>
                            </div>
                        </div>
                        <div className="p-0">
                            {recentEmployees.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {recentEmployees.map((employee) => (
                                        <div key={employee.id} className="p-4 hover:bg-gray-50">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="font-medium text-gray-900">{employee.full_name}</p>
                                                    <p className="text-sm text-gray-500">{employee.position}</p>
                                                </div>
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    employee.status === 'active'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {employee.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-gray-500">
                                    <div className="text-4xl mb-2">👤</div>
                                    <p>No employees added yet</p>
                                    <Link href={route('employees.create')} className="text-blue-600 hover:text-blue-900 text-sm">
                                        Add your first employee →
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Payroll */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-medium text-gray-900">💰 Recent Payroll</h3>
                                <Link href={route('payroll.index')} className="text-blue-600 hover:text-blue-900 text-sm">
                                    View all →
                                </Link>
                            </div>
                        </div>
                        <div className="p-0">
                            {recentPayrollRecords.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {recentPayrollRecords.map((record) => (
                                        <div key={record.id} className="p-4 hover:bg-gray-50">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="font-medium text-gray-900">{record.employee.full_name}</p>
                                                    <p className="text-sm text-gray-500">
                                                        {new Date(record.period_start).toLocaleDateString()} - {new Date(record.period_end).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <span className="font-medium text-green-600">
                                                    ${parseFloat(record.net_pay).toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-gray-500">
                                    <div className="text-4xl mb-2">💵</div>
                                    <p>No payroll records yet</p>
                                    <Link href={route('payroll.create')} className="text-blue-600 hover:text-blue-900 text-sm">
                                        Create first payroll →
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Feature Settings */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">⚙️ System Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium">Daily Wage Calculation</p>
                                <p className="text-sm text-gray-500">Calculate pay based on daily rates</p>
                            </div>
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                settings.daily_wage_enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                                {settings.daily_wage_enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium">Overtime Pay</p>
                                <p className="text-sm text-gray-500">Track and calculate overtime hours</p>
                            </div>
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                settings.overtime_enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                                {settings.overtime_enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium">Attendance Tracking</p>
                                <p className="text-sm text-gray-500">Monitor clock in/out times</p>
                            </div>
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                settings.attendance_enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                                {settings.attendance_enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-medium">Payroll Deductions</p>
                                <p className="text-sm text-gray-500">Apply taxes and other deductions</p>
                            </div>
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                settings.deductions_enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                                {settings.deductions_enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}