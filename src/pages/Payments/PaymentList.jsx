import React from 'react';
import {
    CreditCard,
    Download,
    Filter,
    Plus,
    Search,
    TrendingUp,
    ArrowUpRight,
    Clock,
    ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

const invoices = [
    { id: 'INV-001', tenant: 'John Doe', amount: '$1,200', date: 'Mar 01, 2024', status: 'Paid', method: 'Bank Transfer' },
    { id: 'INV-002', tenant: 'Jane Smith', amount: '$2,450', date: 'Mar 02, 2024', status: 'Pending', method: 'Credit Card' },
    { id: 'INV-003', tenant: 'Robert Brown', amount: '$850', date: 'Feb 28, 2024', status: 'Paid', method: 'Cash' },
    { id: 'INV-004', tenant: 'Emma Wilson', amount: '$1,800', date: 'Feb 25, 2024', status: 'Overdue', method: 'N/A' },
];

const PaymentList = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Payments & Invoices</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage billing, invoices, and payment history.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Export
                    </Button>
                    <Button variant="primary" className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Create Invoice
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-indigo-600 border-none text-white">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-indigo-100 text-sm font-medium">Total Revenue</p>
                                <h3 className="text-3xl font-bold mt-1">$124,500</h3>
                            </div>
                            <div className="p-2 bg-white/10 rounded-lg">
                                <TrendingUp className="w-5 h-5 text-white" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-indigo-100">
                            <span className="flex items-center gap-0.5 text-emerald-300">
                                <ArrowUpRight className="w-3 h-3" /> 12%
                            </span>
                            from last month
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Payments</p>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">$8,240</h3>
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            12 invoices awaiting payment
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Failed Payments</p>
                        <h3 className="text-3xl font-bold text-rose-600 mt-1">$1,800</h3>
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-rose-500 font-medium">
                            Requires immediate action
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Invoices</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-y border-slate-200 dark:border-slate-800">
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Invoice ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tenant</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {invoices.map((inv) => (
                                    <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                                        <td className="px-6 py-4 text-sm font-semibold text-indigo-600 dark:text-indigo-400">{inv.id}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{inv.tenant}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">{inv.amount}</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">{inv.date}</td>
                                        <td className="px-6 py-4">
                                            <Badge variant={inv.status === 'Paid' ? 'success' : inv.status === 'Pending' ? 'warning' : 'danger'}>
                                                {inv.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="sm" title="View Invoice">
                                                <ExternalLink className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default PaymentList;
