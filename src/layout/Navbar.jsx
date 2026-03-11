import React from 'react';
import { Bell, Search, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../utils/utils';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-6 backdrop-blur-md">
            <div className="flex flex-1 items-center">
                <div className="relative group w-full max-w-md hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search properties, tenants, invoices..."
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-transparent focus:bg-white dark:focus:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    title="Toggle theme"
                >
                    {theme === 'light' ? <Moon className="w-5 h-5 text-slate-600" /> : <Sun className="w-5 h-5 text-yellow-400" />}
                </button>

                {/* Notifications */}
                <button className="relative p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                    <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white dark:border-slate-900"></span>
                </button>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-2">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">Alex Johnson</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Property Admin</span>
                    </div>
                    <button className="h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center p-0.5 overflow-hidden transition-transform active:scale-95">
                        <User className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
