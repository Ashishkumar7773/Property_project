import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, ArrowLeft } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';

const ForgotPassword = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-[420px] space-y-8">
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/20 mb-4">
                        <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reset password</h1>
                    <p className="text-slate-500 dark:text-slate-400">No worries, we'll send you reset instructions.</p>
                </div>

                <Card className="border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
                    <CardContent className="p-8">
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <Input
                                label="Email address"
                                placeholder="name@company.com"
                                type="email"
                                icon={Mail}
                            />

                            <Button variant="primary" className="w-full h-11 text-base font-semibold" size="lg">
                                Reset Password
                            </Button>
                        </form>

                        <Link to="/login" className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Back to login
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default ForgotPassword;
