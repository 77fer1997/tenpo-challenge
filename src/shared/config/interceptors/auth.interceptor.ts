import type { InternalAxiosRequestConfig, AxiosError } from 'axios';
import { tokenGenerator } from '@pages/public/Login/utils/token.generator';

const clearAuthAndRedirect = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = '/';
};

export const authRequestInterceptor = (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('authToken');

    if (!token) return config;

    if (tokenGenerator.isTokenExpired(token)) {
        console.warn('Token expirado, limpiando sesión');
        clearAuthAndRedirect();
        return Promise.reject(new Error('Token expirado'));
    }

    if (config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
};

export const authRequestErrorInterceptor = (error: AxiosError) => {
    console.error('Error en request:', error);
    return Promise.reject(error);
};
