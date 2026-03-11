import React from 'react';
import {
    Users,
    Building2,
    CreditCard,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    MoreVertical
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { cn } from '../../utils/utils';

const revenueData = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 2000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
    { name: 'Jul', value: 3490 },
];

const occupancyData = [
    { name: 'W1', value: 85 },
    { name: 'W2', value: 88 },
    { name: 'W3', value: 92 },
    { name: 'W4', value: 90 },
    { name: 'W5', value: 94 },
    { name: 'W6', value: 96 },
];

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => (
    <Card>
        <CardContent className="p-6">
            <div className="flex items-center justify-between">
                <div className={cn("p-2 rounded-lg bg-opacity-10", color)}>
                    <Icon className={cn("w-6 h-6", color.replace('bg-', 'text-'))} />
                </div>
                <div className={cn("flex items-center gap-1 text-xs font-medium", trend === 'up' ? "text-emerald-500" : "text-rose-500")}>
                    {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {trendValue}
                </div>
            </div>
            <div className="mt-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
            </div>
        </CardContent>
    </Card>
);


const Dashboard = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400">Welcome back, here's what's happening with your properties.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="md">Download Report</Button>
                    <Button variant="primary" size="md">Add Property</Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Properties"
                    value="24"
                    icon={Building2}
                    trend="up"
                    trendValue="+12%"
                    color="bg-indigo-500"
                />
                <StatCard
                    title="Total Tenants"
                    value="156"
                    icon={Users}
                    trend="up"
                    trendValue="+5%"
                    color="bg-blue-500"
                />
                <StatCard
                    title="Monthly Revenue"
                    value="$45,280"
                    icon={CreditCard}
                    trend="up"
                    trendValue="+8%"
                    color="bg-emerald-500"
                />
                <StatCard
                    title="Occupancy Rate"
                    value="96.4%"
                    icon={TrendingUp}
                    trend="down"
                    trendValue="-2%"
                    color="bg-amber-500"
                />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Revenue Analytics</CardTitle>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Occupancy Trends</CardTitle>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={occupancyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9' }}
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                />
                                <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Payments</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-800">
                                    <th className="pb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Tenant</th>
                                    <th className="pb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Property</th>
                                    <th className="pb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                                    <th className="pb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="pb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {[
                                    { tenant: 'John Doe', property: 'Sunset Heights A-12', amount: '$1,200', status: 'Completed', date: '2 hours ago' },
                                    { tenant: 'Jane Smith', property: 'Skyline Tower 402', amount: '$2,450', status: 'Pending', date: '5 hours ago' },
                                    { tenant: 'Robert Brown', property: 'Oak Ridge G-5', amount: '$850', status: 'Completed', date: '1 day ago' },
                                    { tenant: 'Emma Wilson', property: 'Central Plaza 10', amount: '$1,800', status: 'Failed', date: '2 days ago' },
                                ].map((item, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="py-4 text-sm font-medium text-slate-900 dark:text-white">{item.tenant}</td>
                                        <td className="py-4 text-sm text-slate-500 dark:text-slate-400">{item.property}</td>
                                        <td className="py-4 text-sm font-semibold text-slate-900 dark:text-white">{item.amount}</td>
                                        <td className="py-4 text-sm">
                                            <span className={cn(
                                                "px-2.5 py-1 rounded-full text-xs font-medium",
                                                item.status === 'Completed' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                    item.status === 'Pending' ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                                                        "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                                            )}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="py-4 text-sm text-slate-500 dark:text-slate-400">
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5" />
                                                {item.date}
                                            </div>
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

export default Dashboard;
