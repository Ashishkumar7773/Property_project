import React from 'react';
import { cn } from '../../utils/utils';

export const Card = ({ children, className }) => (
    <div className={cn("bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all", className)}>
        {children}
    </div>
);

export const CardHeader = ({ children, className }) => (
    <div className={cn("p-6 pb-4 border-b border-slate-200 dark:border-slate-800", className)}>
        {children}
    </div>
);

export const CardTitle = ({ children, className }) => (
    <h3 className={cn("text-lg font-semibold text-slate-900 dark:text-white leading-none", className)}>
        {children}
    </h3>
);

export const CardContent = ({ children, className }) => (
    <div className={cn("p-6", className)}>
        {children}
    </div>
);

export const CardFooter = ({ children, className }) => (
    <div className={cn("p-6 pt-0 border-t border-slate-200 dark:border-slate-800", className)}>
        {children}
    </div>
);
