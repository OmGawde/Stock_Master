import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import receiptService from '../services/receiptService';

const Receipts = () => {
    const [receipts, setReceipts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchReceipts();
    }, []);

    const fetchReceipts = async () => {
        try {
            const data = await receiptService.getReceipts();
            setReceipts(data);
        } catch (error) {
            console.error("Error fetching receipts", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredReceipts = receipts.filter(receipt =>
        receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        receipt.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pendingReceiptsCount = receipts.filter(r => r.status !== 'Done').length;

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Draft':
                return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-[#f3f0fa] text-[#805ad5] border border-[#d6bcfa] dark:bg-[#805ad5]/20 dark:text-[#d6bcfa] dark:border-[#805ad5]/40">{status}</span>;
            case 'Waiting':
                return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-[#e6d0f5] text-[#552e69] dark:bg-[#552e69]/30 dark:text-[#e6d0f5]">{status}</span>;
            case 'Ready':
                return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-[#efe2f5] text-[#714B67] dark:bg-[#714B67]/30 dark:text-[#dcbdd6]">{status}</span>;
            case 'Done':
                return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-[#f1eff4] text-[#4d4d4d] dark:bg-slate-700 dark:text-slate-300">{status}</span>;
            default:
                return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600">{status}</span>;
        }
    };

    return (
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link to="/receipts/new" className="bg-primary hover:bg-[#5d3d54] text-white px-4 py-2 rounded text-sm font-medium flex items-center gap-2 shadow-sm transition-all hover:shadow">
                        NEW
                    </Link>
                    <button className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 px-3 py-2 rounded text-sm font-medium flex items-center gap-2 transition-all shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
                        Import
                    </button>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">filter_list</span>
                        Filters
                    </button>
                    <button className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">tune</span>
                        Group By
                    </button>
                </div>
            </div>

            <div className="flex flex-wrap gap-4">
                <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                    <span className="text-primary font-bold text-xl">{receipts.length}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">Total Receipts</span>
                </div>
                <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                    <span className="text-[#017E84] font-bold text-xl">{pendingReceiptsCount}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">To Process</span>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                <div className="p-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="relative w-full max-w-sm">
                        <input
                            className="w-full pl-3 pr-8 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-400"
                            placeholder="Search..."
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50">
                                <th className="p-3 w-10 pl-4">
                                    <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:bg-slate-900 dark:border-slate-600 ring-0 focus:ring-offset-0" type="checkbox" />
                                </th>
                                <th className="p-3">Reference</th>
                                <th className="p-3">Vendor</th>
                                <th className="p-3">Scheduled Date</th>
                                <th className="p-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800">
                            {loading ? (
                                <tr><td colSpan="5" className="text-center py-8">Loading receipts...</td></tr>
                            ) : filteredReceipts.length === 0 ? (
                                <tr><td colSpan="5" className="text-center py-8">No receipts found.</td></tr>
                            ) : (
                                filteredReceipts.map((receipt) => (
                                    <tr key={receipt._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer">
                                        <td className="p-3 pl-4" onClick={(e) => e.stopPropagation()}>
                                            <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:bg-slate-900 dark:border-slate-600 ring-0 focus:ring-offset-0" type="checkbox" />
                                        </td>
                                        <td className="p-3 font-semibold text-primary">
                                            <Link to={`/receipts/${receipt._id}`} className="hover:underline">
                                                {receipt.receiptNumber}
                                            </Link>
                                        </td>
                                        <td className="p-3 text-slate-700 dark:text-slate-300">{receipt.vendor}</td>
                                        <td className="p-3 text-slate-600 dark:text-slate-400">
                                            {new Date(receipt.scheduledDate).toLocaleDateString()}
                                        </td>
                                        <td className="p-3">
                                            {getStatusBadge(receipt.status)}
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

export default Receipts;
