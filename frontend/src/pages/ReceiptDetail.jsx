import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import receiptService from '../services/receiptService';
import productService from '../services/productService';
import { useAuth } from '../context/AuthContext';

const ReceiptDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const isNew = id === 'new';

    const [receipt, setReceipt] = useState({
        receiptNumber: `WH/IN/${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
        vendor: '',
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
            fetchReceipt();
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

    const fetchReceipt = async () => {
        try {
            const data = await receiptService.getReceiptById(id);
            // Format date for input field
            if (data.scheduledDate) {
                data.scheduledDate = new Date(data.scheduledDate).toISOString().split('T')[0];
            }
            setReceipt(data);
        } catch (err) {
            console.error("Failed to fetch receipt", err);
            setError('Failed to load receipt details.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setReceipt(prev => ({ ...prev, [name]: value }));
    };

    const handleAddProduct = () => {
        if (availableProducts.length === 0) return;

        setReceipt(prev => ({
            ...prev,
            products: [
                ...prev.products,
                {
                    product: availableProducts[0]._id, // Default to first product
                    demand: 1,
                    done: 0
                }
            ]
        }));
    };

    const handleProductChange = (index, field, value) => {
        const updatedProducts = [...receipt.products];
        updatedProducts[index] = { ...updatedProducts[index], [field]: value };
        setReceipt(prev => ({ ...prev, products: updatedProducts }));
    };

    const handleRemoveProduct = (index) => {
        const updatedProducts = [...receipt.products];
        updatedProducts.splice(index, 1);
        setReceipt(prev => ({ ...prev, products: updatedProducts }));
    };

    const handleSave = async () => {
        setSaving(true);
        setError('');

        // Basic validation
        if (!receipt.vendor) {
            setError('Vendor is required');
            setSaving(false);
            return;
        }

        try {
            if (isNew) {
                // Only set status to Draft or Ready based on user input, or keep Draft default
                const newReceipt = await receiptService.createReceipt(receipt);
                navigate(`/receipts/${newReceipt._id}`);
            } else {
                await receiptService.updateReceipt(id, receipt);
                fetchReceipt(); // Reload to get populated fields
            }
        } catch (err) {
            console.error("Error saving receipt", err);
            setError(err.response?.data?.message || 'Error saving receipt');
        } finally {
            setSaving(false);
        }
    };

    const handleValidate = async () => {
        if (isNew) {
            setError("Please save the receipt before validating.");
            return;
        }
        setSaving(true);
        try {
            await receiptService.validateReceipt(id);
            fetchReceipt(); // Refresh to show 'Done' status
        } catch (err) {
            console.error("Error validating receipt", err);
            setError(err.response?.data?.message || 'Error validating receipt');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Loading receipt details...</div>;
    }

    // Find product details for rendering the table
    const getProductDetails = (productId) => {
        // Handle both populated objects and unpopulated string IDs
        const idToFind = typeof productId === 'string' ? productId : productId?._id;
        return availableProducts.find(p => p._id === idToFind) || {};
    };

    return (
        <div className="flex flex-col min-h-[calc(100vh-120px)] bg-[#F9F9F9] dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Header slightly simplified from Stitch for integration ease, keeping core visual styling */}
            <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 h-14 flex items-center justify-between px-4 lg:px-6 shrink-0 z-20">
                <nav aria-label="Breadcrumb" className="flex">
                    <ol className="flex items-center space-x-2">
                        <li><Link to="/receipts" className="text-gray-500 hover:text-gray-700 dark:hover:text-slate-300 text-sm">Receipts</Link></li>
                        <li><span className="text-gray-400">/</span></li>
                        <li><span className="text-gray-900 dark:text-white font-medium text-sm">{receipt.receiptNumber || 'New'}</span></li>
                    </ol>
                </nav>
            </header>

            {/* Action Bar */}
            <div className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-4 lg:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 shadow-sm z-10">
                <div className="flex items-center gap-2">
                    {receipt.status !== 'Done' && (
                        <button
                            onClick={handleValidate}
                            disabled={saving || isNew}
                            className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-medium py-1.5 px-3 rounded text-sm uppercase tracking-wide border border-transparent shadow-sm transition-colors"
                        >
                            Validate
                        </button>
                    )}
                    <button
                        onClick={handleSave}
                        disabled={saving || receipt.status === 'Done'}
                        className="bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600 disabled:opacity-50 text-gray-700 dark:text-slate-200 font-medium py-1.5 px-3 rounded text-sm uppercase tracking-wide border border-gray-300 dark:border-slate-600 shadow-sm transition-colors"
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                    <button
                        onClick={() => navigate('/receipts')}
                        className="bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600 text-gray-700 dark:text-slate-200 font-medium py-1.5 px-3 rounded text-sm uppercase tracking-wide border border-gray-300 dark:border-slate-600 shadow-sm transition-colors"
                    >
                        Cancel
                    </button>
                </div>

                {/* Status Pipeline Visualizer */}
                <div className="flex items-center rounded overflow-hidden text-sm font-medium border border-gray-300 dark:border-slate-600">
                    <div className={`relative px-3 py-1.5 pl-4 pr-3 border-r border-gray-300 dark:border-slate-600 ${receipt.status === 'Draft' ? 'bg-primary text-white shadow-[inset_3px_0_0_0_rgba(255,255,255,0.2)]' : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-400'}`}>
                        Draft
                    </div>
                    <div
                        className={`relative px-3 py-1.5 pl-6 pr-4 border-r border-gray-300 dark:border-slate-600 ${receipt.status === 'Ready' || receipt.status === 'Waiting' ? 'bg-primary text-white shadow-[inset_3px_0_0_0_rgba(255,255,255,0.2)]' : 'bg-white dark:bg-slate-800 text-gray-500 dark:text-slate-500'}`}
                        style={{ clipPath: 'polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%, 10% 50%)', marginLeft: '-10px' }}
                    >
                        Ready
                    </div>
                    <div
                        className={`relative px-3 py-1.5 pl-6 pr-4 ${receipt.status === 'Done' ? 'bg-primary text-white shadow-[inset_3px_0_0_0_rgba(255,255,255,0.2)]' : 'bg-white dark:bg-slate-800 text-gray-500 dark:text-slate-500'}`}
                        style={{ clipPath: 'polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%, 10% 50%)', marginLeft: '-10px' }}
                    >
                        Done
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                {error && (
                    <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm rounded-md mx-auto max-w-7xl min-h-[500px]">
                    <div className="px-6 py-6 md:px-8 border-b border-gray-100 dark:border-slate-700">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{receipt.receiptNumber}</h1>
                    </div>

                    <div className="px-6 md:px-8 pb-6 mt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                            {/* Left Column Form */}
                            <div className="space-y-4">
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <label className="col-span-1 text-sm font-bold text-gray-900 dark:text-slate-300">Receive From</label>
                                    <div className="col-span-2">
                                        <input
                                            name="vendor"
                                            value={receipt.vendor}
                                            onChange={handleChange}
                                            readOnly={receipt.status === 'Done'}
                                            placeholder="e.g. Azure Interior"
                                            className="block w-full border-0 border-b border-gray-300 dark:border-slate-600 bg-transparent focus:border-primary focus:ring-0 text-sm py-1 px-0 text-primary dark:text-purple-400 font-medium disabled:opacity-50"
                                        />
                                    </div>
                                </div>
                                {/* Operation Type omitted for simplicity, hardcoded visually in stitch but conceptually we are a single warehouse for now */}
                            </div>

                            {/* Right Column Form */}
                            <div className="space-y-4">
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <label className="col-span-1 text-sm font-bold text-gray-900 dark:text-slate-300">Scheduled Date</label>
                                    <div className="col-span-2">
                                        <input
                                            type="date"
                                            name="scheduledDate"
                                            value={receipt.scheduledDate}
                                            onChange={handleChange}
                                            readOnly={receipt.status === 'Done'}
                                            className="block w-full border-0 border-b border-gray-300 dark:border-slate-600 bg-transparent focus:border-primary focus:ring-0 text-sm py-1 px-0 text-gray-700 dark:text-slate-300 disabled:opacity-50"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Operations Table */}
                    <div className="mt-4">
                        <div className="border-b border-gray-200 dark:border-slate-700 px-6 md:px-8">
                            <nav aria-label="Tabs" className="-mb-px flex space-x-8">
                                <a className="border-primary text-primary whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm uppercase tracking-wide">
                                    Operations
                                </a>
                            </nav>
                        </div>

                        <div className="p-0 overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                                <thead className="bg-gray-50 dark:bg-slate-800/50">
                                    <tr>
                                        <th className="py-3 pl-6 pr-3 text-left text-xs font-bold text-gray-900 dark:text-slate-300 uppercase tracking-wide w-[40%]">Product</th>
                                        <th className="px-3 py-3 text-left text-xs font-bold text-gray-900 dark:text-slate-300 uppercase tracking-wide">Demand</th>
                                        <th className="px-3 py-3 text-left text-xs font-bold text-gray-900 dark:text-slate-300 uppercase tracking-wide">Done</th>
                                        <th className="px-3 py-3 text-left text-xs font-bold text-gray-900 dark:text-slate-300 uppercase tracking-wide">Unit</th>
                                        <th className="relative py-3 pl-3 pr-6 sm:pr-8 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                                    {receipt.products.map((item, index) => {
                                        const pDetails = getProductDetails(item.product);
                                        return (
                                            <tr key={index} className="group hover:bg-gray-50 dark:hover:bg-slate-700/50">
                                                <td className="whitespace-nowrap py-2 pl-6 pr-3">
                                                    <select
                                                        value={typeof item.product === 'object' ? item.product._id : item.product}
                                                        onChange={(e) => handleProductChange(index, 'product', e.target.value)}
                                                        disabled={receipt.status === 'Done'}
                                                        className="block w-full border-gray-300 dark:border-slate-600 bg-transparent dark:text-slate-300 rounded-sm shadow-sm focus:ring-primary focus:border-primary sm:text-sm py-1"
                                                    >
                                                        {availableProducts.map(p => (
                                                            <option key={p._id} value={p._id} className="dark:bg-slate-800">[{p.sku}] {p.name}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-2">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        value={item.demand}
                                                        onChange={(e) => handleProductChange(index, 'demand', Number(e.target.value))}
                                                        readOnly={receipt.status === 'Done'}
                                                        className="block w-24 border-gray-300 dark:border-slate-600 bg-transparent dark:text-slate-300 rounded-sm shadow-sm focus:ring-primary focus:border-primary sm:text-sm py-1 disabled:opacity-50"
                                                    />
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-2">
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        value={item.done}
                                                        onChange={(e) => handleProductChange(index, 'done', Number(e.target.value))}
                                                        readOnly={receipt.status === 'Done'}
                                                        className={`block w-24 rounded-sm shadow-sm focus:ring-primary focus:border-primary sm:text-sm py-1 disabled:opacity-50 ${item.done < item.demand && receipt.status !== 'Done' ? 'border-red-300 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-slate-600 bg-transparent'} dark:text-slate-300`}
                                                    />
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-2 text-sm text-gray-500 dark:text-slate-400">
                                                    {pDetails.unit || 'Units'}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-2 text-right text-sm">
                                                    {receipt.status !== 'Done' && (
                                                        <button onClick={() => handleRemoveProduct(index)} className="text-gray-400 hover:text-red-600 transition-colors" type="button">
                                                            <span className="material-symbols-outlined text-[18px]">delete</span>
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {receipt.status !== 'Done' && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-3">
                                                <button onClick={handleAddProduct} className="text-primary hover:underline text-sm font-medium flex items-center" type="button">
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

                {/* Footer info */}
                <div className="max-w-7xl mx-auto mt-6 text-sm text-gray-400 dark:text-slate-500 text-right pb-10">
                    <p>Created by {user?.name || 'System'} on {receipt.scheduledDate}</p>
                </div>

            </div>
        </div>
    );
};

export default ReceiptDetail;
