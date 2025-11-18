import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStorage } from '@shared/hooks/useAuthStorage';
import { PublicRoutes } from '@shared/models/routes.model';

/**
 * Hook personalizado para manejar la autenticación en páginas privadas
 * Usa useAuthStorage como abstracción del state management
 * @returns Objeto con información del usuario y función de logout
 */
export const useAuth = () => {
    const navigate = useNavigate();
    const authStorage = useAuthStorage(); // ✅ Abstracción del state management
    const { user } = authStorage.getAuthState();

    const logout = useCallback(() => {
        try {
            // Limpiar autenticación usando la abstracción
            authStorage.clearAuth();

            // Navegar al login con replace para evitar volver atrás
            navigate(PublicRoutes.LOGIN, { replace: true });
        } catch (error) {
            // En caso de error, forzar navegación al login
            console.error('Error durante logout:', error);
            window.location.href = PublicRoutes.LOGIN;
        }
    }, [authStorage, navigate]);

    return {
        user,
        logout,
    };
};
