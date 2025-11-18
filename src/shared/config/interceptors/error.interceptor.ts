import type { AxiosError, AxiosResponse } from 'axios';

const clearAuthAndRedirect = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = '/';
};

export const errorResponseInterceptor = (response: AxiosResponse) => {
    if (!response.data) {
        console.warn('Respuesta sin datos:', response);
    }
    return response;
};

export const errorResponseErrorInterceptor = (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401) {
        clearAuthAndRedirect();
        return Promise.reject(new Error('Sesión expirada'));
    }

    if (status && status >= 500) {
        return Promise.reject(
            new Error('Error del servidor. Por favor, intenta más tarde.')
        );
    }

    if (status && status >= 400) {
        return Promise.reject(
            new Error(`Error en la petición: ${status} - ${error.response?.statusText || 'Error desconocido'}`)
        );
    }

    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        return Promise.reject(
            new Error('La petición tardó demasiado. Por favor, intenta nuevamente.')
        );
    }

    if (!error.response) {
        return Promise.reject(
            new Error('Error de conexión. Verifica tu conexión a internet.')
        );
    }

    return Promise.reject(error);
};
