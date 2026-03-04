import axios from 'axios';

const API_URL = 'http://localhost:5000/api/products';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: { Authorization: `Bearer ${token}` }
    };
};

const getProducts = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

const createProduct = async (productData) => {
    const response = await axios.post(API_URL, productData, getAuthHeaders());
    return response.data;
};

const updateProduct = async (id, productData) => {
    const response = await axios.put(`${API_URL}/${id}`, productData, getAuthHeaders());
    return response.data;
};

const deleteProduct = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};

export default {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
};
