import axios from 'axios';

const API_URL = 'http://localhost:5000/api/locations';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: { Authorization: `Bearer ${token}` }
    };
};

const getLocations = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

const createLocation = async (locationData) => {
    const response = await axios.post(API_URL, locationData, getAuthHeaders());
    return response.data;
};

const updateLocation = async (id, locationData) => {
    const response = await axios.put(`${API_URL}/${id}`, locationData, getAuthHeaders());
    return response.data;
};

const deleteLocation = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};

export default {
    getLocations,
    createLocation,
    updateLocation,
    deleteLocation,
};
