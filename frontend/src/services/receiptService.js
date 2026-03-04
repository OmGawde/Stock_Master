import axios from 'axios';

const API_URL = 'http://localhost:5000/api/receipts';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: { Authorization: `Bearer ${token}` }
    };
};

const getReceipts = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

const getReceiptById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};

const createReceipt = async (receiptData) => {
    const response = await axios.post(API_URL, receiptData, getAuthHeaders());
    return response.data;
};

const updateReceipt = async (id, receiptData) => {
    const response = await axios.put(`${API_URL}/${id}`, receiptData, getAuthHeaders());
    return response.data;
};

const validateReceipt = async (id) => {
    const response = await axios.post(`${API_URL}/${id}/validate`, {}, getAuthHeaders());
    return response.data;
};

export default {
    getReceipts,
    getReceiptById,
    createReceipt,
    updateReceipt,
    validateReceipt,
};
