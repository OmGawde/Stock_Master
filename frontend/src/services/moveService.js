import axios from 'axios';

const API_URL = 'http://localhost:5000/api/moves';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: { Authorization: `Bearer ${token}` }
    };
};

const getMoves = async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await axios.get(`${API_URL}?${params}`, getAuthHeaders());
    return response.data;
};

export default {
    getMoves,
};
