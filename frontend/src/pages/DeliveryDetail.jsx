import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import deliveryService from '../services/deliveryService';
import productService from '../services/productService';
import { useAuth } from '../context/AuthContext';

const DeliveryDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const isNew = id === 'new';

    const [delivery, setDelivery] = useState({
        deliveryNumber: `WH/OUT/${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
        customer: '',
        scheduledDate: new Date().toISOString().split('T')[0],
        status: 'Draft',
        products: []
    });

    const [availableProducts, setAvailableProducts] = useState([]);
    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProducts();
        if (!isNew) {
            fetchDelivery();
        }
    }, [id]);

    const fetchProducts = async () => {
        try {
            const data = await productService.getProducts();
            setAvailableProducts(data);
        } catch (err) {
            console.error("Failed to fetch products for dropdown", err);
        }
    };

    const fetchDelivery = async () => {
        try {
            const data = await deliveryService.getDeliveryById(id);
            if (data.scheduledDate) {
                data.scheduledDate = new Date(data.scheduledDate).toISOString().split('T')[0];
            }
            setDelivery(data);
        } catch (err) {
            console.error("Failed to fetch delivery", err);
            setError('Failed to load delivery details.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDelivery(prev => ({ ...prev, [name]: value }));
    };

    const handleAddProduct = () => {
        if (availableProducts.length === 0) return;

        setDelivery(prev => ({
            ...prev,
            products: [
                ...prev.products,
                {
                    product: availableProducts[0]._id,
                    demand: 1,
                    done: 0
                }
            ]
        }));
    };

    const handleProductChange = (index, field, value) => {
        const updatedProducts = [...delivery.products];
        updatedProducts[index] = { ...updatedProducts[index], [field]: value };
        setDelivery(prev => ({ ...prev, products: updatedProducts }));
    };

    const handleRemoveProduct = (index) => {
        const updatedProducts = [...delivery.products];
        updatedProducts.splice(index, 1);
        setDelivery(prev => ({ ...prev, products: updatedProducts }));
    };

    const handleSave = async () => {
        setSaving(true);
        setError('');

        if (!delivery.customer) {
            setError('Customer is required');
            setSaving(false);
            return;
        }

        try {
            if (isNew) {
                const newDelivery = await deliveryService.createDelivery(delivery);
                navigate(`/deliveries/${newDelivery._id}`);
            } else {
                await deliveryService.updateDelivery(id, delivery);
                fetchDelivery();
            }
        } catch (err) {
            console.error("Error saving delivery", err);
            setError(err.response?.data?.message || 'Error saving delivery');
        } finally {
            setSaving(false);
        }
    };

    const handleValidate = async () => {
        if (isNew) {
            setError("Please save the delivery before validating.");
            return;
        }
        setSaving(true);
        try {
            await deliveryService.validateDelivery(id);
            fetchDelivery();
        } catch (err) {
            console.error("Error validating delivery", err);
            setError(err.response?.data?.message || 'Error validating delivery. Check internal stock.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Loading delivery details...</div>;
    }

    const getProductDetails = (productId) => {
        const idToFind = typeof productId === 'string' ? productId : productId?._id;
        return availableProducts.find(p => p._id === idToFind) || {};
    };

    return (
        <div className="flex flex-col min-h-[calc(100vh-120px)] bg-background-light dark:bg-background-dark rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Header */}
            <header className="bg-white dark:bg-[#1a2632] border-b border-gray-200 dark:border-slate-700 h-14 flex items-center justify-between px-4 lg:px-6 shrink-0 z-20">
                <nav aria-label="Breadcrumb" className="flex">
                    <ol className="flex items-center space-x-2">
                        <li><Link to="/deliveries" className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-sm transition-colors">Deliveries</Link></li>
                        <li><span className="material-symbols-outlined text-[16px] text-slate-400">chevron_right</span></li>
                        <li><span className="text-slate-800 dark:text-white font-bold text-sm">{delivery.deliveryNumber || 'New'}</span></li>
                    </ol>
                </nav>
            </header>

            {/* Action Bar */}
            <div className="bg-white dark:bg-[#1a2632] border-b border-gray-200 dark:border-slate-700 px-4 lg:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 shadow-sm z-10">
                <div className="flex items-center gap-2">
                    {delivery.status !== 'Done' && (
                        <button
                            onClick={handleValidate}
                            disabled={saving || isNew}
                            className="bg-primary hover:bg-[#5d3d54] disabled:opacity-50 text-white font-bold py-1.5 px-3 rounded text-sm uppercase tracking-wide border border-transparent shadow-sm transition-colors"
                        >
                            Validate
                        </button>
                    )}
                    <button
                        onClick={handleSave}
                        disabled={saving || delivery.status === 'Done'}
                        className="bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 disabled:opacity-50 text-slate-700 dark:text-slate-200 font-medium py-1.5 px-3 rounded text-sm uppercase tracking-wide border border-slate-300 dark:border-slate-600 shadow-sm transition-colors"
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                    <button
                        onClick={() => navigate('/deliveries')}
                        className="bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium py-1.5 px-3 rounded text-sm uppercase tracking-wide border border-slate-300 dark:border-slate-600 shadow-sm transition-colors"
                    >
                        Cancel
                    </button>
                </div>

                {/* Status Pipeline Visualizer */}
                <div className="flex items-center rounded overflow-hidden text-sm font-medium border border-slate-300 dark:border-slate-600">
                    <div className={`relative px-3 py-1.5 pl-4 pr-3 border-r border-slate-300 dark:border-slate-600 ${delivery.status === 'Draft' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                        Draft
                    </div>
                    <div
                        className={`relative px-3 py-1.5 pl-6 pr-4 border-r border-slate-300 dark:border-slate-600 ${delivery.status === 'Waiting' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-500'}`}
                        style={{ clipPath: 'polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%, 10% 50%)', marginLeft: '-10px' }}
                    >
                        Waiting
                    </div>
                    <div
                        className={`relative px-3 py-1.5 pl-6 pr-4 border-r border-slate-300 dark:border-slate-600 ${delivery.status === 'Ready' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-500'}`}
                        style={{ clipPath: 'polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%, 10% 50%)', marginLeft: '-10px' }}
                    >
                        Ready
                    </div>
                    <div
                        className={`relative px-3 py-1.5 pl-6 pr-4 ${delivery.status === 'Done' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-500'}`}
                        style={{ clipPath: 'polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%, 10% 50%)', marginLeft: '-10px' }}
                    >
                        Done
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-background-dark">
                {error && (
                    <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm font-medium">
                        {error}
                    </div>
                )}

                <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
                    <div className="mb-4">
                        <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">{delivery.deliveryNumber}</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
                            {/* Left Column Config */}
                            <div className="space-y-3">
                                <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] items-center gap-2 p-1">
                                    <label className="text-sm font-bold text-slate-900 dark:text-slate-100">Customer</label>
                                    <div className="relative">
                                        <input
                                            name="customer"
                                            value={delivery.customer}
                                            onChange={handleChange}
                                            readOnly={delivery.status === 'Done'}
                                            placeholder="e.g. Deco Addict"
                                            className="w-full text-sm font-medium text-primary hover:text-primary-hover focus:border-primary focus:ring-0 bg-transparent border-0 border-b border-transparent hover:border-slate-200 p-0 disabled:opacity-50"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right Column Config */}
                            <div className="space-y-3">
                                <div className="grid grid-cols-1 sm:grid-cols-[130px_1fr] items-center gap-2 p-1">
                                    <label className="text-sm font-bold text-slate-900 dark:text-slate-100">Scheduled Date</label>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            name="scheduledDate"
                                            value={delivery.scheduledDate}
                                            onChange={handleChange}
                                            readOnly={delivery.status === 'Done'}
                                            className="w-full text-sm font-medium text-slate-700 dark:text-slate-300 bg-transparent border-0 border-b border-transparent hover:border-slate-200 focus:border-primary focus:ring-0 p-0 disabled:opacity-50"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Operations Table Section */}
                    <div className="mt-8 border-b border-slate-200 dark:border-slate-700">
                        <ul className="flex flex-wrap -mb-px text-sm font-medium" role="tablist">
                            <li className="mr-6" role="presentation">
                                <button className="inline-block pb-3 border-b-2 border-primary text-primary rounded-t-lg font-bold uppercase text-xs tracking-wider" role="tab" type="button">Operations</button>
                            </li>
                        </ul>
                    </div>

                    <div className="py-4">
                        <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-sm">
                            <table className="w-full text-sm text-left text-slate-600 dark:text-slate-400">
                                <thead className="text-xs text-slate-900 font-bold bg-slate-50 dark:bg-slate-800 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                                    <tr>
                                        <th className="px-4 py-2 w-1/2 font-bold" scope="col">Product</th>
                                        <th className="px-4 py-2 text-right font-bold" scope="col">Demand</th>
                                        <th className="px-4 py-2 text-right font-bold" scope="col">Done</th>
                                        <th className="px-2 py-2 text-center w-8" scope="col"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                    {delivery.products.map((item, index) => {
                                        const pDetails = getProductDetails(item.product);
                                        return (
                                            <tr key={index} className="bg-white dark:bg-[#1a2632] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                                                <td className="px-4 py-2 font-medium text-slate-900 dark:text-white">
                                                    <select
                                                        value={typeof item.product === 'object' ? item.product._id : item.product}
                                                        onChange={(e) => handleProductChange(index, 'product', e.target.value)}
                                                        disabled={delivery.status === 'Done'}
                                                        className="block w-full text-sm bg-transparent border-none focus:ring-primary p-0 dark:text-slate-300"
                                                    >
                                                        {availableProducts.map(p => (
                                                            <option key={p._id} value={p._id} className="dark:bg-slate-800">[{p.sku}] {p.name}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td className="px-4 py-2 text-right">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        value={item.demand}
                                                        onChange={(e) => handleProductChange(index, 'demand', Number(e.target.value))}
                                                        readOnly={delivery.status === 'Done'}
                                                        className="w-20 text-right bg-transparent border-b border-slate-300 focus:border-primary focus:ring-0 rounded-none px-1 py-0.5 text-sm dark:border-slate-600 dark:text-slate-300 disabled:opacity-50"
                                                    />
                                                </td>
                                                <td className="px-4 py-2 text-right">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        value={item.done}
                                                        onChange={(e) => handleProductChange(index, 'done', Number(e.target.value))}
                                                        readOnly={delivery.status === 'Done'}
                                                        className={`w-20 text-right bg-transparent border-b ${item.done < item.demand && delivery.status !== 'Done' ? 'border-red-400 text-red-600' : 'border-slate-300'} focus:border-primary focus:ring-0 rounded-none px-1 py-0.5 text-sm dark:border-slate-600 dark:text-slate-300 disabled:opacity-50`}
                                                    />
                                                </td>
                                                <td className="px-2 py-2 text-center">
                                                    {delivery.status !== 'Done' && (
                                                        <button onClick={() => handleRemoveProduct(index)} className="text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all">
                                                            <span className="material-symbols-outlined text-[16px]">delete</span>
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {delivery.status !== 'Done' && (
                                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                            <td className="px-4 py-2" colSpan="4">
                                                <button onClick={handleAddProduct} className="text-primary hover:text-[#5d3d54] text-sm font-medium flex items-center gap-1 transition-colors">
                                                    Add a line
                                                </button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeliveryDetail;
