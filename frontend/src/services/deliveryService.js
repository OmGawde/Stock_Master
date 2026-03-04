import axios from 'axios';

const API_URL = 'http://localhost:5000/api/deliveries';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: { Authorization: `Bearer ${token}` }
    };
};

const getDeliveries = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

const getDeliveryById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};

const createDelivery = async (deliveryData) => {
    const response = await axios.post(API_URL, deliveryData, getAuthHeaders());
    return response.data;
};

const updateDelivery = async (id, deliveryData) => {
    const response = await axios.put(`${API_URL}/${id}`, deliveryData, getAuthHeaders());
    return response.data;
};

const validateDelivery = async (id) => {
    const response = await axios.post(`${API_URL}/${id}/validate`, {}, getAuthHeaders());
    return response.data;
};

export default {
    getDeliveries,
    getDeliveryById,
    createDelivery,
    updateDelivery,
    validateDelivery,
};
