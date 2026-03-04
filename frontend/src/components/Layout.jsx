import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/', label: 'Dashboard', icon: 'dashboard' },
        { path: '/receipts', label: 'Receipts', icon: 'receipt_long' },
        { path: '/deliveries', label: 'Delivery', icon: 'local_shipping' },
        { path: '/stock', label: 'Stock', icon: 'inventory' },
        { path: '/warehouse-locations', label: 'Locations', icon: 'pin_drop' },
        { path: '/warehouse-locations', label: 'Warehouse', icon: 'warehouse' },
        { path: '/move-history', label: 'Move History', icon: 'history' }, // Added move history
    ];

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-purple-200/20 dark:border-slate-800 bg-primary dark:bg-slate-900 px-6 py-3 shadow-md">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3 text-white cursor-pointer" onClick={() => navigate('/')}>
                        <div className="flex items-center justify-center size-8 rounded-lg bg-white/10 text-white backdrop-blur-sm border border-white/20">
                            <span className="material-symbols-outlined text-[20px]">inventory_2</span>
                        </div>
                        <h2 className="text-lg font-bold leading-tight tracking-tight">StockMaster</h2>
                    </div>
                    <nav className="hidden md:flex items-center gap-6">
                        <Link to="/" className={`text-sm font-bold leading-normal pb-0.5 ${location.pathname === '/' ? 'text-white border-b-2 border-white/50' : 'text-white/70 hover:text-white transition-colors'}`}>Dashboard</Link>
                        <Link to="/stock" className={`text-sm font-bold leading-normal pb-0.5 ${location.pathname.includes('/stock') ? 'text-white border-b-2 border-white/50' : 'text-white/70 hover:text-white transition-colors'}`}>Products</Link>
                        <Link to="/move-history" className={`text-sm font-bold leading-normal pb-0.5 ${location.pathname === '/move-history' ? 'text-white border-b-2 border-white/50' : 'text-white/70 hover:text-white transition-colors'}`}>Move History</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <label className="hidden sm:flex relative min-w-40 md:w-64 h-9">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/50">
                            <span className="material-symbols-outlined text-[18px]">search</span>
                        </div>
                        <input className="form-input block w-full rounded-md border-none bg-white/10 pl-10 pr-3 py-1.5 text-sm text-white placeholder-white/50 focus:ring-1 focus:ring-white/30 focus:bg-white/20 transition-all" placeholder="Search..." type="text" />
                    </label>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center justify-center size-9 rounded-full hover:bg-white/10 text-white transition-colors">
                            <span className="material-symbols-outlined text-[20px]">notifications</span>
                        </button>
                        <button onClick={handleLogout} className="flex items-center justify-center size-9 rounded-full hover:bg-white/10 text-white transition-colors" title="Logout">
                            <span className="material-symbols-outlined text-[20px]">logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <aside className="hidden lg:flex w-64 flex-col justify-between border-r border-slate-200 dark:border-slate-800 bg-[#F9F9FB] dark:bg-slate-900 p-2 h-[calc(100vh-57px)] overflow-y-auto w-64 shrink-0">
                    <div className="flex flex-col gap-4 mt-2">
                        <div className="flex items-center gap-3 mx-2 p-2 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 transition-all cursor-pointer shadow-sm">
                            <div className="size-9 rounded-full bg-slate-200 bg-center bg-cover border border-slate-300 flex items-center justify-center text-primary font-bold">
                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-slate-900 dark:text-white text-sm font-bold leading-tight">{user?.name || 'User'}</h1>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium truncate w-32">{user?.email}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-0.5 px-2">
                            {navItems.map((item) => {
                                const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                                return (
                                    <Link
                                        key={item.label}
                                        to={item.path}
                                        className={`flex items-center gap-3 px-3 py-2 rounded transition-colors group ${isActive ? 'text-white bg-primary shadow-sm' : 'text-slate-700 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-white'}`}
                                    >
                                        <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                    <div className="px-3 py-4 mt-auto">
                        <div className="bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700 shadow-sm">
                            <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">System Status</p>
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Operational</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <main className="flex-1 overflow-y-auto bg-white dark:bg-background-dark p-6 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
