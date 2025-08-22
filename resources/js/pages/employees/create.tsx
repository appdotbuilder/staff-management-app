import React, { FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import Heading from '@/components/heading';
import InputError from '@/components/input-error';

interface EmployeeFormData {
    full_name: string;
    address: string;
    phone_number: string;
    date_of_birth: string;
    start_date: string;
    position: string;
    monthly_salary: string;
    daily_wage: string;
    overtime_rate: string;
    status: string;
    [key: string]: string;
}

export default function CreateEmployee() {
    const { data, setData, post, processing, errors } = useForm<EmployeeFormData>({
        full_name: '',
        address: '',
        phone_number: '',
        date_of_birth: '',
        start_date: '',
        position: '',
        monthly_salary: '',
        daily_wage: '',
        overtime_rate: '',
        status: 'active',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('employees.store'));
    };

    const positions = [
        'Housekeeper',
        'Security Guard',
        'Driver',
        'Gardener',
        'Cook',
        'Cleaner',
        'Maintenance Worker',
        'Caretaker',
        'Other'
    ];

    return (
        <AppShell>
            <Head title="Add Employee" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Heading title="➕ Add Employee" />
                    <Link href={route('employees.index')}>
                        <Button variant="outline">Back to Employees</Button>
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Personal Information */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium text-gray-900">Personal Information</h3>
                                
                                <div>
                                    <Label htmlFor="full_name">Full Name</Label>
                                    <Input
                                        id="full_name"
                                        type="text"
                                        value={data.full_name}
                                        onChange={(e) => setData('full_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.full_name} />
                                </div>

                                <div>
                                    <Label htmlFor="address">Address</Label>
                                    <Textarea
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        rows={3}
                                        required
                                    />
                                    <InputError message={errors.address} />
                                </div>

                                <div>
                                    <Label htmlFor="phone_number">Phone Number</Label>
                                    <Input
                                        id="phone_number"
                                        type="tel"
                                        value={data.phone_number}
                                        onChange={(e) => setData('phone_number', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.phone_number} />
                                </div>

                                <div>
                                    <Label htmlFor="date_of_birth">Date of Birth</Label>
                                    <Input
                                        id="date_of_birth"
                                        type="date"
                                        value={data.date_of_birth}
                                        onChange={(e) => setData('date_of_birth', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.date_of_birth} />
                                </div>
                            </div>

                            {/* Employment Information */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium text-gray-900">Employment Information</h3>
                                
                                <div>
                                    <Label htmlFor="position">Position</Label>
                                    <select
                                        id="position"
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.position}
                                        onChange={(e) => setData('position', e.target.value)}
                                        required
                                    >
                                        <option value="">Select position</option>
                                        {positions.map((position) => (
                                            <option key={position} value={position}>
                                                {position}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.position} />
                                </div>

                                <div>
                                    <Label htmlFor="start_date">Start Date</Label>
                                    <Input
                                        id="start_date"
                                        type="date"
                                        value={data.start_date}
                                        onChange={(e) => setData('start_date', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.start_date} />
                                </div>

                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <select
                                        id="status"
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        required
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                    <InputError message={errors.status} />
                                </div>

                                <div>
                                    <Label htmlFor="monthly_salary">Monthly Salary ($)</Label>
                                    <Input
                                        id="monthly_salary"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.monthly_salary}
                                        onChange={(e) => setData('monthly_salary', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.monthly_salary} />
                                </div>

                                <div>
                                    <Label htmlFor="daily_wage">Daily Wage ($) - Optional</Label>
                                    <Input
                                        id="daily_wage"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.daily_wage}
                                        onChange={(e) => setData('daily_wage', e.target.value)}
                                    />
                                    <InputError message={errors.daily_wage} />
                                </div>

                                <div>
                                    <Label htmlFor="overtime_rate">Overtime Rate ($) - Optional</Label>
                                    <Input
                                        id="overtime_rate"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.overtime_rate}
                                        onChange={(e) => setData('overtime_rate', e.target.value)}
                                    />
                                    <InputError message={errors.overtime_rate} />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end space-x-4">
                            <Link href={route('employees.index')}>
                                <Button variant="outline" type="button">Cancel</Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Creating...' : 'Create Employee'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppShell>
    );
}