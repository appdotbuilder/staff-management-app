import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Props {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
        } | null;
    };
    [key: string]: unknown;
}

export default function Welcome({ auth }: Props) {
    return (
        <>
            <Head title="Staff Management System" />
            
            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                {/* Navigation */}
                <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">SM</span>
                        </div>
                        <span className="font-semibold text-xl">StaffManager</span>
                    </div>
                    
                    <div className="space-x-4">
                        {auth.user ? (
                            <Link href="/dashboard">
                                <Button>Dashboard</Button>
                            </Link>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="outline">Login</Button>
                                </Link>
                                <Link href="/register">
                                    <Button>Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Hero Section */}
                <div className="max-w-7xl mx-auto px-6 py-20">
                    <div className="text-center mb-16">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            👥 Staff Management System
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            Complete solution for managing support staff including housekeepers, security guards, 
                            drivers, and gardeners. Handle employees, payroll, and attendance all in one place.
                        </p>
                        
                        {!auth.user && (
                            <div className="flex justify-center space-x-4">
                                <Link href="/register">
                                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                                        Start Managing Staff 🚀
                                    </Button>
                                </Link>
                                <Link href="/login">
                                    <Button variant="outline" size="lg">
                                        Sign In
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {/* Employee Management */}
                        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                                <span className="text-2xl">👤</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-4">Employee Management</h3>
                            <ul className="text-gray-600 space-y-2">
                                <li>✅ Add & edit employee profiles</li>
                                <li>✅ Track personal details & positions</li>
                                <li>✅ Manage contact information</li>
                                <li>✅ Monitor employment status</li>
                            </ul>
                        </div>

                        {/* Payroll System */}
                        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                                <span className="text-2xl">💰</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-4">Payroll Management</h3>
                            <ul className="text-gray-600 space-y-2">
                                <li>✅ Monthly salary calculations</li>
                                <li>✅ Daily wage support (optional)</li>
                                <li>✅ Overtime pay tracking</li>
                                <li>✅ Deductions & bonuses</li>
                            </ul>
                        </div>

                        {/* Attendance Tracking */}
                        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                                <span className="text-2xl">📅</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-4">Attendance System</h3>
                            <ul className="text-gray-600 space-y-2">
                                <li>✅ Clock in/out tracking</li>
                                <li>✅ Work hours calculation</li>
                                <li>✅ Attendance reports</li>
                                <li>✅ Integration with payroll</li>
                            </ul>
                        </div>
                    </div>

                    {/* Staff Types */}
                    <div className="bg-gray-50 rounded-xl p-8 mb-16">
                        <h3 className="text-2xl font-semibold text-center mb-8">Perfect for Managing</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="text-center">
                                <div className="text-4xl mb-2">🏠</div>
                                <h4 className="font-medium">Housekeepers</h4>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-2">🛡️</div>
                                <h4 className="font-medium">Security Guards</h4>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-2">🚗</div>
                                <h4 className="font-medium">Drivers</h4>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-2">🌱</div>
                                <h4 className="font-medium">Gardeners</h4>
                            </div>
                        </div>
                    </div>

                    {/* Screenshots Mockup */}
                    <div className="text-center mb-16">
                        <h3 className="text-2xl font-semibold mb-8">Intuitive Interface</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Employee Dashboard Mockup */}
                            <div className="bg-white rounded-lg shadow-lg p-6 border">
                                <div className="bg-gray-100 rounded-lg p-8 mb-4">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-20 h-4 bg-blue-300 rounded"></div>
                                        <div className="w-16 h-4 bg-gray-300 rounded"></div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="w-full h-3 bg-gray-300 rounded"></div>
                                        <div className="w-3/4 h-3 bg-gray-300 rounded"></div>
                                        <div className="w-1/2 h-3 bg-gray-300 rounded"></div>
                                    </div>
                                </div>
                                <h4 className="font-medium">Employee Dashboard</h4>
                                <p className="text-sm text-gray-600">View all staff at a glance</p>
                            </div>

                            {/* Payroll Mockup */}
                            <div className="bg-white rounded-lg shadow-lg p-6 border">
                                <div className="bg-gray-100 rounded-lg p-8 mb-4">
                                    <div className="grid grid-cols-3 gap-4 mb-4">
                                        <div className="w-full h-6 bg-green-300 rounded"></div>
                                        <div className="w-full h-6 bg-green-300 rounded"></div>
                                        <div className="w-full h-6 bg-green-300 rounded"></div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="w-full h-2 bg-gray-300 rounded"></div>
                                        <div className="w-2/3 h-2 bg-gray-300 rounded"></div>
                                        <div className="w-4/5 h-2 bg-gray-300 rounded"></div>
                                    </div>
                                </div>
                                <h4 className="font-medium">Payroll Management</h4>
                                <p className="text-sm text-gray-600">Calculate wages automatically</p>
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    {!auth.user && (
                        <div className="text-center bg-blue-600 text-white rounded-xl p-12">
                            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
                            <p className="text-xl mb-8 opacity-90">
                                Join thousands of managers who trust StaffManager for their workforce needs
                            </p>
                            <Link href="/register">
                                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                                    Create Your Account Today 🎯
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="border-t bg-gray-50 py-8">
                    <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
                        <p>© 2024 StaffManager. Built for efficient workforce management.</p>
                    </div>
                </footer>
            </div>
        </>
    );
}