import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';

const Register = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 py-12">
            <div className="w-full max-w-[480px] space-y-8">
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/20 mb-4">
                        <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Create an account</h1>
                    <p className="text-slate-500 dark:text-slate-400">Join 1,000+ property managers scaling their business</p>
                </div>

                <Card className="border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
                    <CardContent className="p-8">
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="First Name" placeholder="John" icon={User} />
                                <Input label="Last Name" placeholder="Doe" icon={User} />
                            </div>

                            <Input
                                label="Email address"
                                placeholder="name@company.com"
                                type="email"
                                icon={Mail}
                            />

                            <Input
                                label="Company Name"
                                placeholder="Acme Properties"
                                icon={Building2}
                            />

                            <div className="space-y-4">
                                <Input
                                    label="Password"
                                    placeholder="••••••••"
                                    type="password"
                                    icon={Lock}
                                />
                                <p className="text-xs text-slate-500">
                                    Must be at least 8 characters long and include a number and a special character.
                                </p>
                            </div>

                            <div className="flex items-start gap-2">
                                <input type="checkbox" id="terms" className="mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                <label htmlFor="terms" className="text-sm text-slate-600 dark:text-slate-400">
                                    I agree to the <Link to="#" className="text-indigo-600 font-medium">Terms of Service</Link> and <Link to="#" className="text-indigo-600 font-medium">Privacy Policy</Link>.
                                </label>
                            </div>

                            <Button variant="primary" className="w-full h-11 text-base font-semibold" size="lg">
                                Create Account
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
