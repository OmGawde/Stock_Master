import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [isLoginTab, setIsLoginTab] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const res = await login(email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
        setIsLoading(false);
    };

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        setIsLoading(true);
        setError('');

        const res = await register(name, email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col">
            <header className="w-full h-16 bg-surface-light dark:bg-surface-dark border-b border-purple-100 dark:border-gray-800 fixed top-0 z-50 flex items-center px-6 lg:px-12 justify-between">
                <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
                    <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg text-primary">
                        <span className="material-symbols-outlined text-2xl">inventory_2</span>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-primary">StockMaster</h2>
                </div>
                <div className="hidden md:flex gap-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                    <a className="hover:text-primary transition-colors" href="#">Products</a>
                    <a className="hover:text-primary transition-colors" href="#">Pricing</a>
                    <a className="hover:text-primary transition-colors" href="#">Support</a>
                </div>
            </header>
            <main className="flex-1 flex items-center justify-center pt-16 px-4 py-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
                    <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl"></div>
                    <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] rounded-full bg-purple-400/5 blur-3xl"></div>
                </div>

                <div className="w-full max-w-[1100px] bg-surface-light dark:bg-surface-dark rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row relative z-10 min-h-[600px] border border-gray-100 dark:border-gray-800">

                    {/* Left Side Branding */}
                    <div className="w-full md:w-5/12 lg:w-1/2 bg-primary relative hidden md:flex flex-col justify-between p-10 lg:p-14 overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-900 opacity-90 z-10"></div>
                        <img alt="Abstract warehouse inventory visualization" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 group-hover:scale-105 transition-transform duration-700 ease-out z-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvypt5drnTrOd1wn7uo21RZwHP8ruoEG1oMW5M2tisSunoYaXRGmUj8UBHcSE7RF3OJslsL0Jh7jjCurHkQ4lj5F1-5mqt8S1PBNI0zb2si99Oaebv8Nt2BRR5gb7fXkA4Dzxh7M9G7Cxd4Q3omcJ-RQKeSsKBBefTghoKVOciWARQNPKPhCPqi7Rv1sjFw06GOcEF0wiy5-d3zCSfpw-qkeoUewU3MmIWCQMfvQZ9lfl_ncN7TGqHjoVP-ZgijIxB9XaAAGj7ud-U" />
                        <div className="relative z-20 text-white">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/10 text-xs font-semibold uppercase tracking-wider mb-6">
                                <span className="material-symbols-outlined text-sm">auto_graph</span>
                                <span>Real-time Analytics</span>
                            </div>
                            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">Master your inventory with precision.</h1>
                            <p className="text-purple-100 text-lg leading-relaxed opacity-90">
                                Join over 4,000 businesses tracking stock, managing receipts, and optimizing deliveries in one seamless dashboard.
                            </p>
                        </div>
                        <div className="relative z-20 flex gap-4 mt-12">
                            <div className="flex -space-x-3">
                                <img alt="User Avatar 1" className="w-10 h-10 rounded-full border-2 border-primary object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmiVp2P64ej3ijIxEFmiuyl0rVioAR9UUPO98PjvPCBOGdcEaw1uK2rYxVY1jZz4pan6jWiqKpQNR04cdFFbAuaBK4rAO754kE9BK2bZUI4_B_tVnoVXzAqVFx4A54BknSOLTWjl7c9TzwUf8PhO91J_dKI7QOA9bqvZuzQBf4T1YKIeW7cmnte3_8qyE-clrDMMSh1UEW-W296f7shPofiwl6xOowB_MSRj7JpsIRibQBsvT15ftlfIsZDs_uWizO7WwxGPB9j0PA" />
                                <img alt="User Avatar 2" className="w-10 h-10 rounded-full border-2 border-primary object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDr6aPa-CgM0RGOS8YKOmu4HbqBWEY-W8a2TK4LUi2T7Y-i736e3WDHPOkaCBFAgH14qsdu6Ya7nMa_HwOkpRNcFF7UKYMFRFGkUR_x1B_ORocYQG1jjw89gyCpv0D0Cn4knsSFr-GeqWSj6ggZLNgHyxzXpMjqWsLQTnKijKtokyeTHcybBJ-4F1nxxShHqzGIwJIMKqMj2PDjkUFGG_9pkkzEnfw4_4mv98dTcbjkurbf_MsSC34A5ZEw9sqxesaCYYJ5yYZMwzK8" />
                                <img alt="User Avatar 3" className="w-10 h-10 rounded-full border-2 border-primary object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRQ9Unmtdu9SzVk7WynZJ0ZjEqGmZnxxNu3E5BoEi6sOS84TLBRciJVpvgpLtYnQKmFmaB8R13hA-BI71Ls5v3yo_fgUwpyp3t1I_le47xpom9taVTVdUN89-LnAYzaEU-gTxv1ranMRloGlLLCv7b1qOyHeWkzuOphcAY1y1CMkZpFRRS8bbzYKMbz1HsIdX9aCyjdcWFxRX_YZ2D8iPYwuZztceDo3vhEp8wN8pDLuXuKwBqmC70NaUeN66CN0s3AfR8dIJElu65" />
                            </div>
                            <div className="flex flex-col justify-center">
                                <div className="flex items-center">
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                </div>
                                <p className="text-xs text-purple-100 font-medium">Loved by managers worldwide</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side Forms */}
                    <div className="w-full md:w-7/12 lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center bg-surface-light dark:bg-surface-dark relative">
                        <div className="w-full max-w-sm mx-auto mb-8 bg-secondary dark:bg-gray-800 p-1 rounded-xl flex">
                            <button
                                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${isLoginTab ? 'shadow-sm bg-white dark:bg-gray-700 text-primary dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                                onClick={() => setIsLoginTab(true)}
                            >
                                Log In
                            </button>
                            <button
                                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${!isLoginTab ? 'shadow-sm bg-white dark:bg-gray-700 text-primary dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                                onClick={() => setIsLoginTab(false)}
                            >
                                Sign Up
                            </button>
                        </div>

                        {error && (
                            <div className="w-full max-w-sm mx-auto mb-4 bg-red-100 text-red-700 p-3 rounded-lg text-sm text-center">
                                {error}
                            </div>
                        )}

                        {/* Login Form */}
                        {isLoginTab && (
                            <div className="w-full max-w-sm mx-auto transition-opacity duration-300">
                                <div className="text-center mb-8">
                                    <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Welcome Back</h2>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">Enter your credentials to access your dashboard.</p>
                                </div>
                                <form className="space-y-5" onSubmit={handleLoginSubmit}>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="email-login">Email Address</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">mail</span>
                                            <input
                                                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm placeholder:text-slate-400"
                                                id="email-login"
                                                placeholder="name@company.com"
                                                required
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="flex justify-between items-center">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="password-login">Password</label>
                                            <a className="text-xs font-semibold text-primary hover:text-primary-hover" href="#">Forgot password?</a>
                                        </div>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">lock</span>
                                            <input
                                                className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm placeholder:text-slate-400"
                                                id="password-login"
                                                placeholder="••••••••"
                                                required
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-2">
                                        <button
                                            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg shadow-lg shadow-purple-500/20 transition-all duration-200 transform active:scale-[0.98] disabled:opacity-50"
                                            type="submit"
                                            disabled={isLoading}
                                        >
                                            {isLoading ? 'Signing In...' : 'Sign In'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Signup Form */}
                        {!isLoginTab && (
                            <div className="w-full max-w-sm mx-auto transition-opacity duration-300">
                                <div className="text-center mb-8">
                                    <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Create Account</h2>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">Join StockMaster and optimize your workflow today.</p>
                                </div>
                                <form className="space-y-4" onSubmit={handleSignupSubmit}>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="name-signup">Full Name</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">person</span>
                                            <input
                                                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm placeholder:text-slate-400"
                                                id="name-signup"
                                                placeholder="John Doe"
                                                required
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="email-signup">Email Address</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">mail</span>
                                            <input
                                                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm placeholder:text-slate-400"
                                                id="email-signup"
                                                placeholder="name@company.com"
                                                required
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="password-signup">Password</label>
                                            <div className="relative">
                                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">lock</span>
                                                <input
                                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm placeholder:text-slate-400"
                                                    id="password-signup"
                                                    placeholder="••••••••"
                                                    required
                                                    type="password"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="confirm-password-signup">Confirm</label>
                                            <div className="relative">
                                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">lock_reset</span>
                                                <input
                                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm placeholder:text-slate-400"
                                                    id="confirm-password-signup"
                                                    placeholder="••••••••"
                                                    required
                                                    type="password"
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-2">
                                        <button
                                            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg shadow-lg shadow-purple-500/20 transition-all duration-200 transform active:scale-[0.98] disabled:opacity-50"
                                            type="submit"
                                            disabled={isLoading}
                                        >
                                            {isLoading ? 'Creating Account...' : 'Create Account'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        <div className="mt-auto pt-8 text-center text-xs text-slate-400">
                            <p>© 2024 StockMaster Inc. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Login;
