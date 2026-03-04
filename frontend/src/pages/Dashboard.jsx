import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
    const [metrics, setMetrics] = useState({
        totalProducts: 0,
        lowStockItems: 0,
        pendingReceipts: 0,
        pendingDeliveries: 0
    });
    const [loading, setLoading] = useState(true);
    const [recentMoves, setRecentMoves] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };

                // Fetch metrics
                const { data: metricsData } = await axios.get('http://localhost:5000/api/dashboard', config);
                setMetrics(metricsData);

                // Fetch recent moves
                const { data: movesData } = await axios.get('http://localhost:5000/api/moves', config);
                setRecentMoves(movesData.slice(0, 5)); // Just get top 5
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-2 border-b border-slate-100">
                <div className="flex flex-col gap-1">
                    <nav aria-label="Breadcrumb" className="flex">
                        <ol className="inline-flex items-center space-x-1 md:space-x-3">
                            <li className="inline-flex items-center">
                                <span className="inline-flex items-center text-sm font-medium text-slate-500">
                                    Inventory
                                </span>
                            </li>
                            <li>
                                <div className="flex items-center">
                                    <span className="material-symbols-outlined text-slate-400 text-sm mx-1">chevron_right</span>
                                    <span className="text-sm font-medium text-slate-900 dark:text-white">Overview</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white tracking-tight mt-1">Dashboard</h1>
                </div>
                <div className="flex gap-3">
                    <button className="hidden md:flex items-center justify-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        Export
                    </button>
                    <button className="hidden md:flex items-center justify-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">tune</span>
                        Filters
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">Loading dashboard...</div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Receipts Card */}
                        <div className="group flex flex-col bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-0 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
                            <div className="p-5 flex justify-between items-start border-b border-slate-100 dark:border-slate-800 relative z-10 bg-gradient-to-r from-purple-50/50 to-white dark:from-slate-900 dark:to-slate-900">
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-primary dark:text-white">Receipts</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="bg-purple-100 text-primary text-xs font-bold px-2 py-0.5 rounded border border-purple-200/30">{metrics.pendingReceipts} To Process</span>
                                        <span className="text-slate-400 text-xs">Updated just now</span>
                                    </div>
                                </div>
                                <div className="p-2 bg-purple-100 dark:bg-primary/20 rounded-md text-primary">
                                    <span className="material-symbols-outlined text-[24px]">receipt_long</span>
                                </div>
                            </div>
                            <div className="p-5 flex-1 flex flex-col justify-end">
                                <div className="flex items-end justify-between mb-4">
                                    <div>
                                        <p className="text-slate-500 text-sm font-medium">Total Pending</p>
                                        <p className="text-4xl font-bold text-slate-800 dark:text-white">{metrics.pendingReceipts}</p>
                                    </div>
                                    <div className="h-10 w-24 bg-slate-100 rounded flex items-end justify-center pb-1 gap-1">
                                        <div className="w-2 h-4 bg-purple-300 rounded-sm"></div>
                                        <div className="w-2 h-6 bg-primary rounded-sm"></div>
                                        <div className="w-2 h-3 bg-purple-300 rounded-sm"></div>
                                        <div className="w-2 h-5 bg-primary rounded-sm"></div>
                                    </div>
                                </div>
                                <Link to="/receipts/new" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary hover:bg-[#5a3a52] text-white rounded text-sm font-bold uppercase tracking-wide transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                                    <span className="material-symbols-outlined text-[18px]">add</span>
                                    New Receipt
                                </Link>
                            </div>
                        </div>

                        {/* Delivery Card */}
                        <div className="group flex flex-col bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-0 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
                            <div className="p-5 flex justify-between items-start border-b border-slate-100 dark:border-slate-800 relative z-10 bg-gradient-to-r from-purple-50/50 to-white dark:from-slate-900 dark:to-slate-900">
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-primary dark:text-white">Delivery Orders</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="bg-purple-100 text-primary text-xs font-bold px-2 py-0.5 rounded border border-purple-200/30">{metrics.pendingDeliveries} To Process</span>
                                        <span className="text-slate-400 text-xs">Updated just now</span>
                                    </div>
                                </div>
                                <div className="p-2 bg-purple-100 dark:bg-primary/20 rounded-md text-primary">
                                    <span className="material-symbols-outlined text-[24px]">local_shipping</span>
                                </div>
                            </div>
                            <div className="p-5 flex-1 flex flex-col justify-end">
                                <div className="flex items-end justify-between mb-4">
                                    <div>
                                        <p className="text-slate-500 text-sm font-medium">Total Pending</p>
                                        <p className="text-4xl font-bold text-slate-800 dark:text-white">{metrics.pendingDeliveries}</p>
                                    </div>
                                    <div className="h-10 w-24 bg-slate-100 rounded flex items-end justify-center pb-1 gap-1">
                                        <div className="w-2 h-3 bg-purple-300 rounded-sm"></div>
                                        <div className="w-2 h-5 bg-primary rounded-sm"></div>
                                        <div className="w-2 h-8 bg-primary rounded-sm"></div>
                                        <div className="w-2 h-4 bg-purple-300 rounded-sm"></div>
                                    </div>
                                </div>
                                <Link to="/deliveries/new" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary hover:bg-[#5a3a52] text-white rounded text-sm font-bold uppercase tracking-wide transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                                    <span className="material-symbols-outlined text-[18px]">add</span>
                                    New Delivery
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Mini KPI Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 hover:border-purple-300/50 transition-colors">
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total SKUs</p>
                            <div className="flex items-baseline justify-between">
                                <p className="text-slate-800 dark:text-white text-xl font-bold">{metrics.totalProducts}</p>
                                <span className="text-xs text-green-600 font-medium">All active</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 hover:border-purple-300/50 transition-colors">
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Low Stock items</p>
                            <div className="flex items-baseline justify-between">
                                <p className="text-red-600 text-xl font-bold flex items-center gap-2">
                                    {metrics.lowStockItems}
                                    <span className="material-symbols-outlined text-[18px]">warning</span>
                                </p>
                                <span className="text-xs text-red-500 font-medium">Action Needed</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 hover:border-purple-300/50 transition-colors">
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Warehouses</p>
                            <div className="flex items-baseline justify-between">
                                <p className="text-slate-800 dark:text-white text-xl font-bold">1</p>
                                <span className="text-xs text-slate-400 font-medium">Main</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 hover:border-purple-300/50 transition-colors">
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">System Status</p>
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Online</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Operations Table */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mt-2">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50">
                            <h3 className="text-slate-800 dark:text-white text-base font-bold">Recent Operations</h3>
                            <div className="flex gap-2">
                                <Link to="/move-history" className="text-sm text-primary hover:underline font-medium">
                                    View All
                                </Link>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                                <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-bold text-slate-500 border-b border-slate-100">
                                    <tr>
                                        <th className="px-5 py-3 font-bold" scope="col">Reference</th>
                                        <th className="px-5 py-3 font-bold" scope="col">Operation</th>
                                        <th className="px-5 py-3 font-bold" scope="col">Product</th>
                                        <th className="px-5 py-3 font-bold" scope="col">Qty</th>
                                        <th className="px-5 py-3 font-bold" scope="col">Status</th>
                                        <th className="px-5 py-3 text-right font-bold" scope="col">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {recentMoves.length === 0 ? (
                                        <tr><td colSpan="6" className="text-center py-8">No recent movements found</td></tr>
                                    ) : (
                                        recentMoves.map((move) => (
                                            <tr key={move._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer text-slate-800 dark:text-slate-300">
                                                <td className="px-5 py-3.5 font-bold text-primary dark:text-white">{move.reference}</td>
                                                <td className="px-5 py-3.5">
                                                    <span className={`text-xs font-semibold px-2 py-1 rounded border ${move.type === 'Receipt' ? 'bg-blue-50 text-blue-700 border-blue-100' : move.type === 'Delivery' ? 'bg-orange-50 text-orange-700 border-orange-100' : 'bg-gray-50 text-gray-700 border-gray-100'}`}>
                                                        {move.type}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3.5 font-medium">{move.product?.name || 'Unknown'}</td>
                                                <td className="px-5 py-3.5 font-mono">{move.quantity.toFixed(2)}</td>
                                                <td className="px-5 py-3.5">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold uppercase ${move.status === 'Done' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                                        {move.status}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3.5 text-right text-slate-500">{new Date(move.date).toLocaleDateString()}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
