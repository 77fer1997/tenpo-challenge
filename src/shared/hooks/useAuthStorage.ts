import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { login, logout } from '../../store/slices/authSlice';

export const useAuthStorage = () => {
    const dispatch = useAppDispatch();
    const auth = useAppSelector((state) => state.auth);

    return {
        saveAuth: (token: string, email: string) => {
            dispatch(login({ token, email }));
        },

        clearAuth: () => {
            dispatch(logout());
        },

        getAuthState: () => ({
            isAuthenticated: auth.isAuthenticated,
            token: auth.token,
            user: auth.user,
        }),
    };
};
