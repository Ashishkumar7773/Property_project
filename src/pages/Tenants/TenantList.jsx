import React, { useState } from 'react';
import {
    Users,
    Search,
    Filter,
    Plus,
    Mail,
    Phone,
    Home,
    MoreVertical,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { cn } from '../../utils/utils';

const tenants = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        property: 'Sunset Heights A-12',
        status: 'Active',
        rentStatus: 'Paid',
        joinedDate: 'Jan 12, 2024',
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        phone: '+1 (555) 987-6543',
        property: 'Skyline Tower 402',
        status: 'Active',
        rentStatus: 'Overdue',
        joinedDate: 'Mar 05, 2024',
    },
    {
        id: 3,
        name: 'Robert Brown',
        email: 'robert.b@example.com',
        phone: '+1 (555) 456-7890',
        property: 'Oak Ridge G-5',
        status: 'Inactive',
        rentStatus: 'N/A',
        joinedDate: 'Nov 20, 2023',
    },
];

const TenantList = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tenants</h1>
                    <p className="text-slate-500 dark:text-slate-400">View and manage all tenant records.</p>
                </div>
                <Button variant="primary" className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Tenant
                </Button>
            </div>

            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by name, email, or property..."
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="flex items-center gap-2">
                                <Filter className="w-4 h-4" />
                                Filters
                            </Button>
                            <Button variant="outline">Export</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Tenant Name</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Contact</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Property</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Rent Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {tenants.map((tenant) => (
                                <tr key={tenant.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 text-xs font-bold">
                                                {tenant.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">{tenant.name}</span>
                                                <span className="text-xs text-slate-500">Joined {tenant.joinedDate}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                                                <Mail className="w-3 h-3" />
                                                {tenant.email}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                                                <Phone className="w-3 h-3" />
                                                {tenant.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                                        <div className="flex items-center gap-1.5">
                                            <Home className="w-3.5 h-3.5 text-indigo-500" />
                                            {tenant.property}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={tenant.status === 'Active' ? 'success' : 'default'}>
                                            {tenant.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5">
                                            {tenant.rentStatus === 'Paid' ? (
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                            ) : tenant.rentStatus === 'Overdue' ? (
                                                <AlertCircle className="w-4 h-4 text-rose-500" />
                                            ) : null}
                                            <span className={cn(
                                                "text-xs font-semibold",
                                                tenant.rentStatus === 'Paid' ? "text-emerald-600" :
                                                    tenant.rentStatus === 'Overdue' ? "text-rose-600" :
                                                        "text-slate-400"
                                            )}>
                                                {tenant.rentStatus}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default TenantList;
