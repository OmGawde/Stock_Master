import React, { useState, useEffect } from 'react';
import moveService from '../services/moveService';

const MoveHistory = () => {
    const [moves, setMoves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    useEffect(() => {
        fetchMoves();
    }, []);

    const fetchMoves = async () => {
        try {
            const data = await moveService.getMoves();
            setMoves(data);
        } catch (error) {
            console.error("Error fetching move history", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredMoves = moves.filter(move => {
        const matchesSearch =
            (move.reference && move.reference.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (move.product && move.product.name && move.product.name.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesStatus = statusFilter === 'All' || move.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalMoves = moves.length;
    const completedMoves = moves.filter(m => m.status === 'Done').length;
    const pendingMoves = moves.filter(m => m.status === 'Draft' || m.status === 'Ready' || m.status === 'Waiting').length;
    const cancelledMoves = moves.filter(m => m.status === 'Cancelled').length;

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Done':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary dark:bg-purple-900/30 dark:text-purple-400 border border-primary/20"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span>{status}</span>;
            case 'Draft':
            case 'Waiting':
            case 'Ready':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{status}</span>;
            case 'Cancelled':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200"><span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>{status}</span>;
            default:
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 border border-slate-200"><span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>{status}</span>;
        }
    };

    return (
        <div className="mx-auto max-w-7xl flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-primary dark:text-white">Move History Log</h1>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">Track all stock transfers, receipts, and deliveries across locations.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 rounded-sm border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[20px]">download</span>
                        Export
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-1 rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 border-l-4 border-l-primary">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Moves</p>
                        <span className="material-symbols-outlined text-primary/50">swap_horiz</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{totalMoves}</p>
                    </div>
                </div>

                <div className="flex flex-col gap-1 rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Pending</p>
                        <span className="material-symbols-outlined text-slate-400">pending_actions</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{pendingMoves}</p>
                    </div>
                </div>

                <div className="flex flex-col gap-1 rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Completed</p>
                        <span className="material-symbols-outlined text-slate-400">check_circle</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{completedMoves}</p>
                    </div>
                </div>

                <div className="flex flex-col gap-1 rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Cancelled</p>
                        <span className="material-symbols-outlined text-slate-400">cancel</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{cancelledMoves}</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-4 rounded-t-lg bg-white p-4 shadow-sm border border-slate-200 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative flex-1 max-w-md">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary material-symbols-outlined">search</span>
                        <input
                            className="w-full rounded-sm border border-slate-300 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            placeholder="Search by reference or product..."
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-primary dark:text-slate-400">Status</span>
                            <select
                                className="rounded-sm border-slate-300 bg-white py-1.5 pl-3 pr-8 text-sm text-slate-700 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Statuses</option>
                                <option value="Done">Done</option>
                                <option value="Ready">Ready</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="overflow-hidden rounded-b-lg border border-t-0 border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 -mt-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-[#f1eef0] text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90">Reference</th>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90">Date</th>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90">Source</th>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90">Destination</th>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90">Product</th>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90 text-right">Qty</th>
                                <th className="px-4 py-3 font-bold tracking-wide text-xs uppercase opacity-90">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {loading ? (
                                <tr><td colSpan="7" className="px-4 py-8 text-center text-slate-500">Loading history...</td></tr>
                            ) : filteredMoves.length === 0 ? (
                                <tr><td colSpan="7" className="px-4 py-8 text-center text-slate-500">No move history found.</td></tr>
                            ) : (
                                filteredMoves.map((move) => (
                                    <tr key={move._id} className="group hover:bg-[#f1eef0]/50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-4 py-3.5 font-bold text-primary dark:text-purple-400">
                                            {move.reference}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                            {new Date(move.date).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                                            <div className="flex items-center gap-1.5">
                                                <span className="material-symbols-outlined text-[16px] text-slate-400">{move.type === 'Receipt' ? 'output' : 'input'}</span>
                                                {move.source}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                                            <div className="flex items-center gap-1.5">
                                                <span className="material-symbols-outlined text-[16px] text-slate-400">{move.type === 'Receipt' ? 'input' : 'output'}</span>
                                                {move.destination}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="font-semibold text-slate-800 dark:text-white">
                                                {move.product?.name || 'Unknown Product'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-right font-medium text-slate-900 dark:text-white">
                                            {move.quantity}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {getStatusBadge(move.status)}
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

export default MoveHistory;
