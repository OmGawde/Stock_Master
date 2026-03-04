import React, { useState, useEffect } from 'react';
import productService from '../services/productService';

const Stock = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const [showAddModal, setShowAddModal] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', sku: '', category: '', unit: '', stock: 0 });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await productService.getProducts();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await productService.createProduct(newProduct);
            setShowAddModal(false);
            setNewProduct({ name: '', sku: '', category: '', unit: '', stock: 0 });
            fetchProducts();
        } catch (error) {
            console.error("Error adding product", error);
            alert("Failed to add product");
        }
    };

    const handleDeleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await productService.deleteProduct(id);
                fetchProducts();
            } catch (error) {
                console.error("Error deleting product", error);
                alert("Failed to delete product. It might be in use.");
            }
        }
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="mx-auto flex max-w-7xl flex-col gap-8 relative">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Stock Inventory</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Manage your product stock levels, tracking, and unit costs.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined text-lg">download</span>
                        Export
                    </button>
                    <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 rounded-lg bg-primary hover:bg-primary-hover px-4 py-2 text-sm font-bold text-white shadow-md shadow-primary/20 transition-colors">
                        <span className="material-symbols-outlined text-lg">add</span>
                        Add Product
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center">
                <div className="relative flex flex-1 items-center">
                    <span className="material-symbols-outlined absolute left-3 text-slate-400">search</span>
                    <input
                        className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                        placeholder="Search by product name or SKU..."
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px] border-collapse text-left">
                        <thead className="bg-primary text-white dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white/90 dark:text-slate-400 w-1/3">Product</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white/90 dark:text-slate-400">Category</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white/90 dark:text-slate-400">Unit</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white/90 dark:text-slate-400">On Hand</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white/90 dark:text-slate-400">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-white/90 dark:text-slate-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                            {loading ? (
                                <tr><td colSpan="6" className="text-center py-8">Loading products...</td></tr>
                            ) : filteredProducts.length === 0 ? (
                                <tr><td colSpan="6" className="text-center py-8">No products found.</td></tr>
                            ) : (
                                filteredProducts.map((product) => (
                                    <tr key={product._id} className="group odd:bg-white even:bg-slate-50 hover:bg-purple-50 dark:odd:bg-slate-900 dark:even:bg-slate-900/50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-slate-200 flex items-center justify-center text-primary font-bold uppercase">
                                                    {product.name.charAt(0)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{product.name}</span>
                                                    <span className="text-xs text-slate-500 dark:text-slate-400">SKU: {product.sku}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{product.category}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{product.unit}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <input
                                                    className="w-20 rounded-md border border-slate-200 bg-transparent px-2 py-1 text-sm font-semibold text-slate-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary dark:text-white dark:border-slate-700 dark:focus:bg-slate-700 transition-all hover:bg-white"
                                                    min="0"
                                                    type="number"
                                                    value={product.stock}
                                                    readOnly // For now it's read only directly in table
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {product.stock <= 5 && product.stock > 0 ? (
                                                <span className="inline-flex items-center rounded-full bg-fuchsia-100 px-2.5 py-0.5 text-xs font-bold text-fuchsia-700 border border-fuchsia-200 dark:bg-fuchsia-900/30 dark:text-fuchsia-300 dark:border-fuchsia-800">
                                                    Low Stock
                                                </span>
                                            ) : product.stock === 0 ? (
                                                <span className="inline-flex items-center rounded-full bg-pink-100 px-2.5 py-0.5 text-xs font-bold text-pink-700 border border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800">
                                                    Out of Stock
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 border border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800">
                                                    In Stock
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="rounded-full p-2 text-primary/70 hover:bg-primary/10 hover:text-primary dark:hover:bg-slate-700 transition-colors">
                                                <span className="material-symbols-outlined text-lg">edit</span>
                                            </button>
                                            <button onClick={() => handleDeleteProduct(product._id)} className="rounded-full p-2 text-red-500/70 hover:bg-red-50 hover:text-red-600 dark:hover:bg-slate-700 transition-colors ml-2">
                                                <span className="material-symbols-outlined text-lg">delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                            <h2 className="text-lg font-bold text-primary dark:text-white">Add New Product</h2>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleAddProduct} className="p-6 flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Name</label>
                                <input required type="text" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">SKU</label>
                                <input required type="text" value={newProduct.sku} onChange={e => setNewProduct({ ...newProduct, sku: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                                    <input required type="text" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Unit</label>
                                    <select required value={newProduct.unit} onChange={e => setNewProduct({ ...newProduct, unit: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                        <option value="">Select...</option>
                                        <option value="Units">Units</option>
                                        <option value="kg">kg</option>
                                        <option value="lbs">lbs</option>
                                        <option value="Boxes">Boxes</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Initial Stock</label>
                                <input required type="number" min="0" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) || 0 })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                            </div>
                            <div className="pt-4 flex justify-end gap-3 mt-2 border-t border-slate-100 dark:border-slate-800">
                                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-slate-300 rounded text-slate-700 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded text-sm font-bold shadow transition-colors">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Stock;
