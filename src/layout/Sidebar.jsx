import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    BarChart3,
    Building2,
    Users,
    ClipboardList,
    CreditCard,
    Wrench,
    PieChart,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Home
} from 'lucide-react';
import { cn } from '../utils/utils';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const menuItems = [
        { title: 'Dashboard', icon: Home, path: '/' },
        { title: 'Properties', icon: Building2, path: '/properties' },
        { title: 'Tenants', icon: Users, path: '/tenants' },
        { title: 'Leases', icon: ClipboardList, path: '/leases' },
        { title: 'Payments', icon: CreditCard, path: '/payments' },
        { title: 'Maintenance', icon: Wrench, path: '/maintenance' },
        { title: 'Reports', icon: PieChart, path: '/reports' },
        { title: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 z-40 h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300",
                isOpen ? "w-64" : "w-20"
            )}
        >
            <div className="flex flex-col h-full">
                {/* Logo Section */}
                <div className="flex items-center justify-between p-6">
                    <div className={cn("flex items-center gap-3 transition-opacity duration-300", !isOpen && "opacity-0 invisible w-0")}>
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <Building2 className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400">
                            ProManager
                        </span>
                    </div>
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    >
                        {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                </div>

                {/* Navigation Section */}
                <nav className="flex-1 px-4 space-y-1.5 mt-4 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                                isActive
                                    ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium"
                                    : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-300"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5 shrink-0 transition-colors")} />
                            <span className={cn("whitespace-nowrap transition-all duration-300", !isOpen && "opacity-0 w-0 overflow-hidden")}>
                                {item.title}
                            </span>
                            {!isOpen && (
                                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                    {item.title}
                                </div>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Section */}
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <button
                        className={cn(
                            "flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group",
                            !isOpen && "justify-center"
                        )}
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        <span className={cn("whitespace-nowrap transition-all duration-300", !isOpen && "opacity-0 w-0 overflow-hidden")}>
                            Logout
                        </span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
