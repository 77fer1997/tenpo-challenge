import { tokenGenerator } from '@pages/public/Login/utils/token.generator';

interface StoredAuth {
    token: string | null;
    user: { email: string } | null;
}

/**
 * Valida el token almacenado en localStorage
 * Limpia el storage si el token está expirado
 * @returns Token y usuario si son válidos, null si no
 */
export const validateStoredToken = (): StoredAuth => {
    const token = localStorage.getItem('authToken');
    const userStr = localStorage.getItem('user');

    if (!token) {
        return { token: null, user: null };
    }

    if (tokenGenerator.isTokenExpired(token)) {
        console.warn('Token expirado al cargar la aplicación');
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        return { token: null, user: null };
    }

    const user = userStr ? JSON.parse(userStr) : null;
    return { token, user };
};
