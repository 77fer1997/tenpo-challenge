import { createSlice } from '@reduxjs/toolkit';
import { validateStoredToken } from '@shared/utils/auth.utils';

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    user: { email: string } | null;
}

const { token, user } = validateStoredToken();

const initialState: AuthState = {
    isAuthenticated: !!token,
    token,
    user,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: { payload: { token: string; email: string } }) => {
            state.isAuthenticated = true;
            state.token = action.payload.token;
            state.user = { email: action.payload.email };
            localStorage.setItem('authToken', action.payload.token);
            localStorage.setItem('user', JSON.stringify({ email: action.payload.email }));
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.token = null;
            state.user = null;
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
