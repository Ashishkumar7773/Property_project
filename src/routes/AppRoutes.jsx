import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';

// Pages
import Dashboard from '../pages/Dashboard/Dashboard';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import PropertyList from '../pages/Properties/PropertyList';
import TenantList from '../pages/Tenants/TenantList';
import LeaseList from '../pages/Leases/LeaseList';
import PaymentList from '../pages/Payments/PaymentList';
import MaintenanceList from '../pages/Maintenance/MaintenanceList';
import Settings from '../pages/Settings/Settings';

// Placeholder components for other pages
const PlaceholderPage = ({ title }) => (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h1 className="text-2xl font-bold dark:text-white">{title}</h1>
        <p className="text-slate-500">This module is under construction. Check back soon!</p>
    </div>
);

const AppRoutes = () => {
    return (
        <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Main App Routes */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="properties" element={<PropertyList />} />
                <Route path="tenants" element={<TenantList />} />
                <Route path="leases" element={<LeaseList />} />
                <Route path="payments" element={<PaymentList />} />
                <Route path="maintenance" element={<MaintenanceList />} />
                <Route path="reports" element={<PlaceholderPage title="Reports & Analytics" />} />
                <Route path="settings" element={<Settings />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default AppRoutes;
