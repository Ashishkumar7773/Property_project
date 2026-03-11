import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { cn } from '../utils/utils';

const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

            <div className={cn(
                "transition-all duration-300 min-h-screen flex flex-col",
                sidebarOpen ? "pl-64" : "pl-20"
            )}>
                <Navbar />
                <main className="flex-1 p-6 md:p-8 max-w-[1600px] mx-auto w-full">
                    <Outlet />
                </main>

                <footer className="py-6 px-8 border-t border-slate-200 dark:border-slate-800 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        &copy; {new Date().getFullYear()} ProManager PMS. All rights reserved.
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default MainLayout;
