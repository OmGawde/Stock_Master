import React, { useState, useEffect } from 'react';
import warehouseService from '../services/warehouseService';
import locationService from '../services/locationService';

const WarehouseSetup = () => {
    const [warehouses, setWarehouses] = useState([]);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('warehouses'); // 'warehouses' | 'locations'

    // Forms
    const [newWarehouse, setNewWarehouse] = useState({ name: '', shortCode: '', address: '' });
    const [newLocation, setNewLocation] = useState({ name: '', shortCode: '', warehouseId: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [whData, locData] = await Promise.all([
                warehouseService.getWarehouses(),
                locationService.getLocations()
            ]);
            setWarehouses(whData);
            setLocations(locData);
            if (whData.length > 0 && !newLocation.warehouseId) {
                setNewLocation(prev => ({ ...prev, warehouseId: whData[0]._id }));
            }
        } catch (error) {
            console.error("Error fetching setup data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateWarehouse = async (e) => {
        e.preventDefault();
        try {
            await warehouseService.createWarehouse(newWarehouse);
            setNewWarehouse({ name: '', shortCode: '', address: '' });
            fetchData();
        } catch (err) {
            console.error("Error creating warehouse", err);
        }
    };

    const handleCreateLocation = async (e) => {
        e.preventDefault();
        try {
            await locationService.createLocation(newLocation);
            setNewLocation({ name: '', shortCode: '', warehouseId: warehouses[0]?._id || '' });
            fetchData();
        } catch (err) {
            console.error("Error creating location", err);
        }
    };

    const handleDeleteWarehouse = async (id) => {
        if (window.confirm('Are you sure you want to delete this warehouse?')) {
            try {
                await warehouseService.deleteWarehouse(id);
                fetchData();
            } catch (err) {
                console.error("Error deleting", err);
            }
        }
    };

    const handleDeleteLocation = async (id) => {
        if (window.confirm('Are you sure you want to delete this location?')) {
            try {
                await locationService.deleteLocation(id);
                fetchData();
            } catch (err) {
                console.error("Error deleting", err);
            }
        }
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 overflow-hidden relative min-h-[calc(100vh-100px)]">
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 shadow-sm z-10">
                <div className="flex flex-col gap-1">
                    <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                        <span className="hover:text-primary transition-colors cursor-pointer">Configuration</span>
                        <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                        <span className="text-slate-800 dark:text-white font-medium">Warehouse Setup</span>
                    </nav>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-5xl mx-auto bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 rounded-sm">

                    <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-700">
                        <h1 className="text-3xl text-primary dark:text-white font-bold mb-2 tracking-tight">Facilities Management</h1>
                        <p className="text-slate-500 text-sm">Configure your warehouses and internal locations.</p>
                    </div>

                    <div className="border-b border-slate-200 dark:border-slate-700 px-8 pt-4">
                        <ul className="flex gap-6 -mb-px text-sm font-medium">
                            <li onClick={() => setActiveTab('warehouses')} className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'warehouses' ? 'border-primary text-primary dark:text-purple-400 dark:border-purple-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}>Warehouses</li>
                            <li onClick={() => setActiveTab('locations')} className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'locations' ? 'border-primary text-primary dark:text-purple-400 dark:border-purple-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}>Locations</li>
                        </ul>
                    </div>

                    <div className="p-8">
                        {loading ? (
                            <div className="text-center py-8 text-slate-500">Loading configuration...</div>
                        ) : activeTab === 'warehouses' ? (
                            /* WAREHOUSES TAB */
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Create Warehouse Form */}
                                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded border border-slate-200 dark:border-slate-700">
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase mb-4 tracking-wider">Quick Add Warehouse</h3>
                                    <form onSubmit={handleCreateWarehouse} className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-primary dark:text-purple-400 mb-1">Name</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="e.g. Main Distribution Center"
                                                value={newWarehouse.name}
                                                onChange={(e) => setNewWarehouse({ ...newWarehouse, name: e.target.value })}
                                                className="block w-full border-0 border-b border-slate-300 dark:border-slate-600 bg-transparent py-1.5 focus:ring-0 focus:border-primary sm:text-sm px-0 dark:text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-primary dark:text-purple-400 mb-1">Short Code</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="e.g. WH"
                                                value={newWarehouse.shortCode}
                                                onChange={(e) => setNewWarehouse({ ...newWarehouse, shortCode: e.target.value.toUpperCase() })}
                                                className="block w-full border-0 border-b border-slate-300 dark:border-slate-600 bg-transparent py-1.5 focus:ring-0 focus:border-primary sm:text-sm px-0 uppercase dark:text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-primary dark:text-purple-400 mb-1">Address</label>
                                            <textarea
                                                required
                                                placeholder="Full address..."
                                                value={newWarehouse.address}
                                                onChange={(e) => setNewWarehouse({ ...newWarehouse, address: e.target.value })}
                                                className="block w-full border-0 border-b border-slate-300 dark:border-slate-600 bg-transparent py-2 focus:ring-0 focus:border-primary sm:text-sm px-0 resize-none h-16 dark:text-white"
                                            />
                                        </div>
                                        <div className="pt-2 text-right">
                                            <button type="submit" className="bg-primary hover:bg-[#5d3d54] text-white px-4 py-1.5 rounded text-sm uppercase font-bold shadow-sm transition-colors">
                                                Add Warehouse
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                {/* Warehouse List */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase mb-4 tracking-wider">Active Warehouses</h3>
                                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm overflow-hidden">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 font-medium border-b border-slate-200 dark:border-slate-700">
                                                <tr>
                                                    <th className="px-4 py-2 font-bold">Code</th>
                                                    <th className="px-4 py-2 font-bold">Name</th>
                                                    <th className="px-4 py-2 text-right"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                                {warehouses.length > 0 ? warehouses.map(wh => (
                                                    <tr key={wh._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 group">
                                                        <td className="px-4 py-3 text-primary dark:text-purple-400 font-bold whitespace-nowrap">{wh.shortCode}</td>
                                                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{wh.name}</td>
                                                        <td className="px-4 py-3 text-right">
                                                            <button onClick={() => handleDeleteWarehouse(wh._id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <span className="material-symbols-outlined text-[18px]">delete</span>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                )) : (
                                                    <tr><td colSpan="3" className="px-4 py-4 text-center text-slate-500">No warehouses configured.</td></tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* LOCATIONS TAB */
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Create Location Form */}
                                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded border border-slate-200 dark:border-slate-700">
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase mb-4 tracking-wider">Quick Add Location</h3>
                                    <form onSubmit={handleCreateLocation} className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-primary dark:text-purple-400 mb-1">Parent Warehouse</label>
                                            <select
                                                required
                                                value={newLocation.warehouseId}
                                                onChange={(e) => setNewLocation({ ...newLocation, warehouseId: e.target.value })}
                                                className="block w-full border-0 border-b border-slate-300 dark:border-slate-600 bg-transparent py-1.5 focus:ring-0 focus:border-primary sm:text-sm px-0 dark:text-white"
                                            >
                                                {warehouses.map(wh => (
                                                    <option key={wh._id} value={wh._id} className="dark:bg-slate-800">[{wh.shortCode}] {wh.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-primary dark:text-purple-400 mb-1">Location Name</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="e.g. Shelf 1"
                                                value={newLocation.name}
                                                onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                                                className="block w-full border-0 border-b border-slate-300 dark:border-slate-600 bg-transparent py-1.5 focus:ring-0 focus:border-primary sm:text-sm px-0 dark:text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-primary dark:text-purple-400 mb-1">Short Code</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="e.g. S1"
                                                value={newLocation.shortCode}
                                                onChange={(e) => setNewLocation({ ...newLocation, shortCode: e.target.value.toUpperCase() })}
                                                className="block w-full border-0 border-b border-slate-300 dark:border-slate-600 bg-transparent py-1.5 focus:ring-0 focus:border-primary sm:text-sm px-0 uppercase dark:text-white"
                                            />
                                        </div>
                                        <div className="pt-2 text-right">
                                            <button type="submit" className="bg-primary hover:bg-[#5d3d54] text-white px-4 py-1.5 rounded text-sm uppercase font-bold shadow-sm transition-colors disabled:opacity-50" disabled={warehouses.length === 0}>
                                                Add Location
                                            </button>
                                        </div>
                                    </form>
                                    {warehouses.length === 0 && (
                                        <p className="text-xs text-red-500 mt-2">Please create a warehouse first.</p>
                                    )}
                                </div>

                                {/* Location List */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase mb-4 tracking-wider">Active Locations</h3>
                                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm overflow-hidden">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 font-medium border-b border-slate-200 dark:border-slate-700">
                                                <tr>
                                                    <th className="px-4 py-2 font-bold">Path</th>
                                                    <th className="px-4 py-2 text-right"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                                {locations.length > 0 ? locations.map(loc => {
                                                    const parentWH = warehouses.find(w => w._id === (typeof loc.warehouseId === 'object' ? loc.warehouseId._id : loc.warehouseId));
                                                    const path = `${parentWH ? parentWH.shortCode : 'WH'}/${loc.shortCode}`;
                                                    return (
                                                        <tr key={loc._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 group">
                                                            <td className="px-4 py-3 font-medium text-primary dark:text-purple-400 whitespace-nowrap">
                                                                {path}
                                                                <span className="block text-xs text-slate-500 font-normal">{loc.name}</span>
                                                            </td>
                                                            <td className="px-4 py-3 text-right align-top pt-3">
                                                                <button onClick={() => handleDeleteLocation(loc._id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    )
                                                }) : (
                                                    <tr><td colSpan="2" className="px-4 py-4 text-center text-slate-500">No locations configured.</td></tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WarehouseSetup;
