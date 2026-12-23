import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:5000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('jwtToken') || localStorage.getItem('jwtToken');
    if (token && config.url !== '/api/member/login') {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;