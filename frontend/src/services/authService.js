import axios from 'axios';

// Get token from local storage
const getToken = () => localStorage.getItem('token');

const authService = axios.create({
    baseURL: 'http://localhost:5000/api/auth',
    headers: {
        'Content-Type': 'application/json',
    },
});

authService.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const register = async (userData) => {
    const response = await authService.post('/register', userData);
    if (response.data) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

const login = async (userData) => {
    const response = await authService.post('/login', userData);
    if (response.data) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

const getProfile = async () => {
    const response = await authService.get('/profile');
    return response.data;
};

export default {
    register,
    login,
    logout,
    getProfile,
};
