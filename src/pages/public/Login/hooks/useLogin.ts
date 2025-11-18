import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStorage } from '../../../../shared/hooks/useAuthStorage';
import { PrivateRoutes } from '../../../../shared/models/routes.model';
import { loginService } from '../services/login.service';
import type { LoginCredentials } from '../types/auth.types';

/**
 * Hook personalizado para manejar la lógica de login
 * Usa useAuthStorage como abstracción del state management
 * @returns Objeto con función login, estado de loading y error
 */
export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const authStorage = useAuthStorage(); // ✅ Abstracción del state management

    const login = useCallback(
        async (credentials: LoginCredentials) => {
            // Resetear estado de error
            setError('');
            setLoading(true);

            try {
                // Validar que las credenciales existen
                if (!credentials) {
                    throw new Error('Las credenciales son requeridas');
                }

                // Llamar al servicio de autenticación
                const response = await loginService(credentials);

                // Validar respuesta del servicio
                if (!response || !response.token || !response.email) {
                    throw new Error('Respuesta de autenticación inválida');
                }

                // Guardar autenticación usando la abstracción
                authStorage.saveAuth(response.token, response.email);

                // Navegar a home después de login exitoso
                navigate(PrivateRoutes.HOME, { replace: true });
            } catch (err) {
                // Manejo detallado de errores
                let errorMessage = 'Error al iniciar sesión. Por favor, intenta nuevamente.';

                if (err instanceof Error) {
                    errorMessage = err.message;
                }

                setError(errorMessage);

                // Re-lanzar el error para que el componente pueda manejarlo si es necesario
                throw err;
            } finally {
                // Siempre resetear el estado de loading
                setLoading(false);
            }
        },
        [authStorage, navigate]
    );

    return {
        login,
        loading,
        error,
    };
};
