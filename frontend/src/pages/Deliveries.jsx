import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import deliveryService from '../services/deliveryService';

const Deliveries = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const fetchDeliveries = async () => {
        try {
            const data = await deliveryService.getDeliveries();
            setDeliveries(data);
        } catch (error) {
            console.error("Error fetching deliveries", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredDeliveries = deliveries.filter(delivery =>
        delivery.deliveryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        delivery.customer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pendingDeliveriesCount = deliveries.filter(d => d.status !== 'Done').length;

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Draft':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-500 border border-slate-200"><span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>{status}</span>;
            case 'Waiting':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 border border-amber-200"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{status}</span>;
            case 'Ready':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#017e84]/10 text-[#017e84] border border-[#017e84]/20"><span className="w-1.5 h-1.5 rounded-full bg-[#017e84]"></span>{status}</span>;
            case 'Done':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span>{status}</span>;
            default:
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200"><span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>{status}</span>;
        }
    };

    return (
        <div className="mx-auto max-w-7xl flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-extrabold text-primary dark:text-slate-50 tracking-tight">Deliveries</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-base">Manage outgoing stock and delivery orders.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 h-10 px-4 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all">
                        <span className="material-symbols-outlined text-[20px]">file_download</span>
                        Export
                    </button>
                    <Link to="/deliveries/new" className="bg-primary hover:bg-[#5a3a52] text-white shadow-lg shadow-purple-900/10 h-10 px-4 rounded-lg text-sm font-bold flex items-center gap-2 transition-all">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        New Delivery
                    </Link>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1 max-w-md">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 material-symbols-outlined">search</span>
                        <input
                            className="w-full pl-10 pr-4 py-2.5 bg-[#f1eef0]/50 dark:bg-slate-800 border-0 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                            placeholder="Search deliveries..."
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#f1eef0]/30 dark:bg-slate-800/50 border-b border-primary/10 dark:border-slate-800">
                                <th className="py-4 px-6 text-xs font-bold text-primary dark:text-slate-400 uppercase tracking-wider whitespace-nowrap w-[20%]">Reference</th>
                                <th className="py-4 px-6 text-xs font-bold text-primary dark:text-slate-400 uppercase tracking-wider whitespace-nowrap w-[25%]">Customer</th>
                                <th className="py-4 px-6 text-xs font-bold text-primary dark:text-slate-400 uppercase tracking-wider whitespace-nowrap w-[20%]">Scheduled Date</th>
                                <th className="py-4 px-6 text-xs font-bold text-primary dark:text-slate-400 uppercase tracking-wider whitespace-nowrap w-[10%]">Status</th>
                                <th className="py-4 px-6 text-xs font-bold text-primary dark:text-slate-400 uppercase tracking-wider whitespace-nowrap w-[10%] text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {loading ? (
                                <tr><td colSpan="5" className="text-center py-8">Loading deliveries...</td></tr>
                            ) : filteredDeliveries.length === 0 ? (
                                <tr><td colSpan="5" className="text-center py-8">No deliveries found.</td></tr>
                            ) : (
                                filteredDeliveries.map((delivery) => (
                                    <tr key={delivery._id} className="hover:bg-[#f1eef0]/20 dark:hover:bg-slate-800/50 transition-colors group">
                                        <td className="py-4 px-6">
                                            <Link to={`/deliveries/${delivery._id}`} className="font-bold text-primary hover:text-[#5a3a52] hover:underline text-sm">
                                                {delivery.deliveryNumber}
                                            </Link>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 flex items-center justify-center text-xs font-bold">
                                                    {delivery.customer ? delivery.customer.substring(0, 2).toUpperCase() : 'CU'}
                                                </div>
                                                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{delivery.customer}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                                            {new Date(delivery.scheduledDate).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-6">
                                            {getStatusBadge(delivery.status)}
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <Link to={`/deliveries/${delivery._id}`} className="text-slate-400 hover:text-primary dark:text-slate-500 dark:hover:text-primary transition-colors p-1 rounded-md hover:bg-[#f1eef0]/50 dark:hover:bg-slate-800 inline-block">
                                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Deliveries;
