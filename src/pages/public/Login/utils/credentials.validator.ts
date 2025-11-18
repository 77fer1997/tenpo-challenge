import type { LoginCredentials } from '../types/auth.types';

const EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const credentialsValidator = {
    isValidEmail: (email: string): boolean => {
        return EMAIL_REGEX.test(email.trim());
    },

    validate: (credentials: LoginCredentials): void => {
        const email = credentials.email?.trim();
        const password = credentials.password;

        if (!email) {
            throw new Error('El correo electrónico es requerido');
        }

        if (!password) {
            throw new Error('La contraseña es requerida');
        }

        if (!credentialsValidator.isValidEmail(email)) {
            throw new Error('El formato del correo electrónico es inválido');
        }
    },
};
