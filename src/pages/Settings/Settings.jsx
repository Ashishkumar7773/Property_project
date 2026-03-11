import React from 'react';
import {
    User,
    Bell,
    Shield,
    Globe,
    CreditCard,
    Mail,
    Lock,
    ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { cn } from '../../utils/utils';

const Settings = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage your account and platform preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <nav className="space-y-1">
                    {[
                        { name: 'Profile', icon: User, active: true },
                        { name: 'Notifications', icon: Bell },
                        { name: 'Security', icon: Shield },
                        { name: 'Appearance', icon: Globe },
                        { name: 'Billing', icon: CreditCard },
                    ].map((item) => (
                        <button
                            key={item.name}
                            className={cn(
                                "w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                                item.active
                                    ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 shadow-sm"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className="w-4 h-4" />
                                {item.name}
                            </div>
                            {item.active && <ChevronRight className="w-4 h-4" />}
                        </button>
                    ))}
                </nav>

                <div className="md:col-span-3 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                                <div className="w-20 h-20 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-2xl font-bold">
                                    AJ
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white">Profile Photo</h4>
                                    <p className="text-xs text-slate-500 mb-3">Update your avatar. Min 400x400px.</p>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm">Change Photo</Button>
                                        <Button variant="ghost" size="sm" className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/10">Remove</Button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input label="Full Name" defaultValue="Alex Johnson" />
                                <Input label="Email Address" defaultValue="alex.j@promanager.com" icon={Mail} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input label="Job Title" defaultValue="Property Admin" />
                                <Input label="Phone Number" defaultValue="+1 (555) 000-1234" />
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button variant="primary">Save Changes</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-rose-100 dark:border-rose-900/30">
                        <CardHeader className="bg-rose-50/30 dark:bg-rose-900/5">
                            <CardTitle className="text-rose-600">Danger Zone</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Delete Account</h4>
                                    <p className="text-xs text-slate-500">Once deleted, your data cannot be recovered.</p>
                                </div>
                                <Button variant="danger" size="sm">Delete Account</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};


export default Settings;
