import { credentialsValidator } from './credentials.validator';
import { tokenGenerator } from './token.generator';
import type { LoginCredentials, LoginResponse } from '../types/auth.types';

const LOGIN_DELAY_MS = 800;

const VALID_CREDENTIALS = {
    email: 'admin@tenpo.com',
    password: 'Tenpo2025',
} as const;

export const simulateFakeLogin = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {
    credentialsValidator.validate(credentials);

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const email = credentials.email.toLowerCase().trim();
            const password = credentials.password;

            if (
                email !== VALID_CREDENTIALS.email ||
                password !== VALID_CREDENTIALS.password
            ) {
                reject(new Error('Credenciales incorrectas'));
                return;
            }

            const token = tokenGenerator.generateFakeToken(email);

            resolve({
                token,
                email,
            });
        }, LOGIN_DELAY_MS);
    });
};
