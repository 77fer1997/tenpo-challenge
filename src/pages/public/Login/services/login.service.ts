import type { LoginCredentials, LoginResponse } from '../types/auth.types';


/**
 * Realiza el login del usuario
 * @param credentials - Credenciales del usuario (email y password)
 * @returns Promise con token y email del usuario
 * @throws Error si la petición falla
 */
export const loginService = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {
    try {
        const { simulateFakeLogin } = await import('../utils/login.simulator');
        return await simulateFakeLogin(credentials);
    } catch (error) {
        // Re-lanzar el error para que el hook lo maneje
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Error al iniciar sesión');
    }
};
