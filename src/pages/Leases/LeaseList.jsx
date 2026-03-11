import React from 'react';
import {
    FileText,
    Search,
    Filter,
    Plus,
    Calendar,
    DollarSign,
    User,
    MoreVertical,
    ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

const leases = [
    {
        id: 1,
        tenant: 'John Doe',
        property: 'Sunset Heights A-12',
        startDate: 'Jan 15, 2024',
        endDate: 'Jan 14, 2025',
        amount: '$1,200',
        status: 'Active',
    },
    {
        id: 2,
        tenant: 'Jane Smith',
        property: 'Skyline Tower 402',
        startDate: 'Mar 01, 2024',
        endDate: 'Feb 28, 2025',
        amount: '$2,450',
        status: 'Expiring Soon',
    },
    {
        id: 3,
        tenant: 'Robert Brown',
        property: 'Oak Ridge G-5',
        startDate: 'Dec 01, 2023',
        endDate: 'Nov 30, 2024',
        amount: '$850',
        status: 'Active',
    },
];

const LeaseList = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Lease Agreements</h1>
                    <p className="text-slate-500 dark:text-slate-400">Track and manage property lease contracts.</p>
                </div>
                <Button variant="primary" className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    New Lease
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {leases.map((lease) => (
                    <Card key={lease.id} className="hover:border-indigo-200 dark:hover:border-indigo-900 transition-all">
                        <CardContent className="p-6">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{lease.property}</h3>
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            <User className="w-3.5 h-3.5" />
                                            {lease.tenant}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-1 lg:max-w-2xl">
                                    <div className="space-y-1">
                                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Duration</span>
                                        <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {lease.startDate} <ArrowRight className="w-3 h-3 mx-1" /> {lease.endDate}
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Rent Amount</span>
                                        <div className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                                            <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                                            {lease.amount} <span className="text-xs font-normal text-slate-400">/ month</span>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</span>
                                        <div>
                                            <Badge variant={lease.status === 'Active' ? 'success' : 'warning'}>
                                                {lease.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Button variant="outline" size="sm">View Contract</Button>
                                    <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                                        <MoreVertical className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default LeaseList;
