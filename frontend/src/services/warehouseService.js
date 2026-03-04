import axios from 'axios';

const API_URL = 'http://localhost:5000/api/warehouses';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: { Authorization: `Bearer ${token}` }
    };
};

const getWarehouses = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

const createWarehouse = async (warehouseData) => {
    const response = await axios.post(API_URL, warehouseData, getAuthHeaders());
    return response.data;
};

const updateWarehouse = async (id, warehouseData) => {
    const response = await axios.put(`${API_URL}/${id}`, warehouseData, getAuthHeaders());
    return response.data;
};

const deleteWarehouse = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};

export default {
    getWarehouses,
    createWarehouse,
    updateWarehouse,
    deleteWarehouse,
};
