import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Lock, Github } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';

const Login = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-[420px] space-y-8">
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/20 mb-4 animate-bounce-slow">
                        <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back</h1>
                    <p className="text-slate-500 dark:text-slate-400">Enter your credentials to access your PMS dashboard</p>
                </div>

                <Card className="border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
                    <CardContent className="p-8">
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <Input
                                label="Email address"
                                placeholder="name@company.com"
                                type="email"
                                icon={Mail}
                            />
                            <div className="space-y-1">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                                    <Link to="/forgot-password" size="sm" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                                <Input
                                    placeholder="••••••••"
                                    type="password"
                                    icon={Lock}
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="remember" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                <label htmlFor="remember" className="text-sm text-slate-600 dark:text-slate-400">Remember me for 30 days</label>
                            </div>

                            <Button variant="primary" className="w-full h-11 text-base font-semibold" size="lg">
                                Sign in
                            </Button>
                        </form>

                        <div className="mt-8 relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white dark:bg-slate-900 px-4 text-slate-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-4">
                            <Button variant="outline" className="w-full flex items-center gap-2 h-11 border-slate-200 dark:border-slate-800">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#EA4335" d="M12 11.5v3.3h5.7c-.2 1.3-1.4 3.8-5.7 3.8-3.7 0-6.7-3-6.7-6.8s3-6.8 6.7-6.8c2.1 0 3.5.9 4.3 1.7l2.6-2.6c-1.7-1.6-3.9-2.5-6.9-2.5-5.5 0-10 4.5-10 10s4.5 10 10 10c5.7 0 9.6-4 9.6-9.8 0-.7-.1-1.2-.2-1.8H12z" />
                                </svg>
                                Google
                            </Button>
                            <Button variant="outline" className="w-full flex items-center gap-2 h-11 border-slate-200 dark:border-slate-800">
                                <Github className="w-5 h-5" />
                                GitHub
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    Don't have an account?{' '}
                    <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                        Start a 14-day free trial
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
