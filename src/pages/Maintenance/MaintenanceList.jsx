import React from 'react';
import {
    Wrench,
    Search,
    Plus,
    Clock,
    User,
    Building2,
    AlertTriangle,
    CheckCircle2,
    MoreVertical
} from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { cn } from '../../utils/utils';

const requests = [
    {
        id: 'REQ-101',
        subject: 'Leaking Faucet',
        property: 'Sunset Heights A-12',
        tenant: 'John Doe',
        status: 'In Progress',
        priority: 'Medium',
        date: '2 hours ago',
    },
    {
        id: 'REQ-102',
        subject: 'AC Not Working',
        property: 'Skyline Tower 402',
        tenant: 'Jane Smith',
        status: 'Pending',
        priority: 'High',
        date: '5 hours ago',
    },
    {
        id: 'REQ-103',
        subject: 'Broken Window',
        property: 'Oak Ridge G-5',
        tenant: 'Robert Brown',
        status: 'Completed',
        priority: 'Low',
        date: '1 day ago',
    },
];

const MaintenanceList = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Maintenance Requests</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage and track property repair requests.</p>
                </div>
                <Button variant="primary" className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    New Request
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {requests.map((req) => (
                    <Card key={req.id} className="hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start gap-4">
                                    <div className={cn(
                                        "p-3 rounded-xl",
                                        req.status === 'Pending' ? "bg-amber-50 dark:bg-amber-900/20 text-amber-600" :
                                            req.status === 'In Progress' ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600" :
                                                "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600"
                                    )}>
                                        <Wrench className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{req.id}</span>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{req.subject}</h3>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                                            <div className="flex items-center gap-1">
                                                <Building2 className="w-3.5 h-3.5" />
                                                {req.property}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <User className="w-3.5 h-3.5" />
                                                {req.tenant}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3.5 h-3.5" />
                                                {req.date}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Priority</span>
                                        <Badge variant={req.priority === 'High' ? 'danger' : req.priority === 'Medium' ? 'warning' : 'info'}>
                                            {req.priority}
                                        </Badge>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
                                        <Badge variant={req.status === 'Pending' ? 'warning' : req.status === 'In Progress' ? 'info' : 'success'}>
                                            {req.status}
                                        </Badge>
                                    </div>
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


export default MaintenanceList;
