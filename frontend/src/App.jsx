import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Stock from './pages/Stock';
import Receipts from './pages/Receipts';
import ReceiptDetail from './pages/ReceiptDetail';
import Deliveries from './pages/Deliveries';
import DeliveryDetail from './pages/DeliveryDetail';
import WarehouseSetup from './pages/WarehouseSetup';
import MoveHistory from './pages/MoveHistory';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

const App = () => {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/stock" element={<Stock />} />
                            <Route path="/receipts" element={<Receipts />} />
                            <Route path="/receipts/:id" element={<ReceiptDetail />} />
                            <Route path="/deliveries" element={<Deliveries />} />
                            <Route path="/deliveries/:id" element={<DeliveryDetail />} />
                            <Route path="/warehouse-locations" element={<WarehouseSetup />} />
                            <Route path="/move-history" element={<MoveHistory />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;
