import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { tokenGenerator } from '@pages/public/Login/utils/token.generator';

/**
 * Instancia configurada de Axios para todas las peticiones HTTP
 * Incluye interceptores para manejo de autenticación y errores
 */
const axiosInstance = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        try {
            const token = localStorage.getItem('authToken');

            if (token) {
                // Validar si el token ha expirado
                if (tokenGenerator.isTokenExpired(token)) {
                    console.warn('Token expirado, limpiando sesión');
                    localStorage.removeItem('authToken');
                    localStorage.removeItem('user');
                    window.location.href = '/';
                    return Promise.reject(new Error('Token expirado'));
                }

                // Agregar token al header si es válido
                if (config.headers) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
            }

            return config;
        } catch (error) {
            console.error('Error en request interceptor:', error);
            return config;
        }
    },
    (error: AxiosError) => {
        console.error('Error en request:', error);
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        // Validar que la respuesta tiene datos
        if (!response.data) {
            console.warn('Respuesta sin datos:', response);
        }
        return response;
    },
    (error: AxiosError) => {
        try {
            // Error de autenticación - limpiar sesión y redirigir
            if (error.response?.status === 401) {
                console.warn('Sesión expirada o no autorizada');
                localStorage.removeItem('authToken');
                localStorage.removeItem('user');
                window.location.href = '/';
                return Promise.reject(new Error('Sesión expirada'));
            }

            // Error de servidor (5xx)
            if (error.response?.status && error.response.status >= 500) {
                console.error('Error del servidor:', error.response.status);
                return Promise.reject(
                    new Error('Error del servidor. Por favor, intenta más tarde.')
                );
            }

            // Error de cliente (4xx)
            if (error.response?.status && error.response.status >= 400) {
                console.error('Error de cliente:', error.response.status);
                return Promise.reject(
                    new Error(
                        `Error en la petición: ${error.response.status} - ${error.response.statusText || 'Error desconocido'
                        }`
                    )
                );
            }

            // Error de red o timeout
            if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
                console.error('Timeout en la petición');
                return Promise.reject(
                    new Error('La petición tardó demasiado. Por favor, intenta nuevamente.')
                );
            }

            // Error de red
            if (!error.response) {
                console.error('Error de red:', error.message);
                return Promise.reject(
                    new Error('Error de conexión. Verifica tu conexión a internet.')
                );
            }

            // Error desconocido
            return Promise.reject(error);
        } catch (handlerError) {
            console.error('Error en response interceptor:', handlerError);
            return Promise.reject(error);
        }
    }
);

export default axiosInstance;
