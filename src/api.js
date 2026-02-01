import axios from 'axios';
import { Cookies } from 'react-cookie';

const cookies = new Cookies();
const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use(
    (config) => {
        const token = cookies.get('token'); // or 'accessToken' depending on how we set it. The user said 'token' cookie usually. I'll stick to cookie name 'token' or whatever login sets.
        if (token) {
            config.headers['x-access-token'] = token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
