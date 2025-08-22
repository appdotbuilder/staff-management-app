import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import Heading from '@/components/heading';

interface Employee {
    id: number;
    full_name: string;
    position: string;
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
    created_at: string;
    employee: Employee;
}

interface Props {
    payrollRecords: {
        data: PayrollRecord[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
        current_page: number;
        last_page: number;
    };
    [key: string]: unknown;
}

export default function PayrollIndex({ payrollRecords }: Props) {
    const handleDelete = (record: PayrollRecord) => {
        if (confirm(`Are you sure you want to delete this payroll record for ${record.employee.full_name}?`)) {
            router.delete(route('payroll.destroy', record.id));
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'paid':
                return 'bg-green-100 text-green-800';
            case 'approved':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AppShell>
            <Head title="Payroll Records" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Heading title="💰 Payroll Records" />
                    <Link href={route('payroll.create')}>
                        <Button>Create Payroll Record</Button>
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Employee
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Period
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Days Worked
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Gross Pay
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Deductions
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Net Pay
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {payrollRecords.data.map((record) => (
                                    <tr key={record.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">
                                                    {record.employee.full_name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {record.employee.position}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div>
                                                <div>{new Date(record.period_start).toLocaleDateString()}</div>
                                                <div className="text-gray-500">to {new Date(record.period_end).toLocaleDateString()}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {record.days_worked} days
                                            {parseFloat(record.overtime_hours) > 0 && (
                                                <div className="text-xs text-gray-500">
                                                    +{record.overtime_hours}h overtime
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            ${parseFloat(record.gross_pay).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                                            ${parseFloat(record.deductions).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                                            ${parseFloat(record.net_pay).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                                                {record.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                            <Link
                                                href={route('payroll.show', record.id)}
                                                className="text-blue-600 hover:text-blue-900"
                                            >
                                                View
                                            </Link>
                                            <Link
                                                href={route('payroll.edit', record.id)}
                                                className="text-indigo-600 hover:text-indigo-900"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(record)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {payrollRecords.data.length === 0 && (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">💵</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No payroll records yet</h3>
                            <p className="text-gray-500 mb-4">Create your first payroll record to get started</p>
                            <Link href={route('payroll.create')}>
                                <Button>Create Payroll Record</Button>
                            </Link>
                        </div>
                    )}

                    {/* Summary Statistics */}
                    {payrollRecords.data.length > 0 && (
                        <div className="border-t bg-gray-50 px-6 py-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                                <div>
                                    <p className="text-sm text-gray-500">Total Records</p>
                                    <p className="text-lg font-semibold text-gray-900">{payrollRecords.data.length}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Total Gross Pay</p>
                                    <p className="text-lg font-semibold text-gray-900">
                                        ${payrollRecords.data.reduce((sum, record) => sum + parseFloat(record.gross_pay), 0).toLocaleString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Total Deductions</p>
                                    <p className="text-lg font-semibold text-red-600">
                                        ${payrollRecords.data.reduce((sum, record) => sum + parseFloat(record.deductions), 0).toLocaleString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Total Net Pay</p>
                                    <p className="text-lg font-semibold text-green-600">
                                        ${payrollRecords.data.reduce((sum, record) => sum + parseFloat(record.net_pay), 0).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Pagination */}
                    {payrollRecords.data.length > 0 && payrollRecords.last_page > 1 && (
                        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                            <div className="flex justify-between flex-1 sm:hidden">
                                {payrollRecords.current_page > 1 && (
                                    <Link
                                        href={payrollRecords.links[payrollRecords.current_page - 2]?.url || '#'}
                                        className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                    >
                                        Previous
                                    </Link>
                                )}
                                {payrollRecords.current_page < payrollRecords.last_page && (
                                    <Link
                                        href={payrollRecords.links[payrollRecords.current_page]?.url || '#'}
                                        className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                    >
                                        Next
                                    </Link>
                                )}
                            </div>
                            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm text-gray-700">
                                        Page <span className="font-medium">{payrollRecords.current_page}</span> of{' '}
                                        <span className="font-medium">{payrollRecords.last_page}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}