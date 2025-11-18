interface TokenPayload {
    email: string;
    exp: number; // Expiration time (timestamp en segundos)
}

/**
 * Generador de tokens JWT fake con expiración
 */
export const tokenGenerator = {
    /**
     * Genera un token JWT fake que expira en 60 minutos
     */
    generateFakeToken: (email: string): string => {
        const now = Math.floor(Date.now() / 1000);
        const payload: TokenPayload = {
            email,
            exp: now + 60 * 60, // Expira en 60 minutos
        };

        // Estructura JWT: header.payload.signature
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const encodedPayload = btoa(JSON.stringify(payload));
        const signature = btoa(`fake-sig-${now}`);

        return `${header}.${encodedPayload}.${signature}`;
    },

    /**
     * Verifica si un token ha expirado
     */
    isTokenExpired: (token: string): boolean => {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return true;

            const payload: TokenPayload = JSON.parse(atob(parts[1]));
            const now = Math.floor(Date.now() / 1000);

            return now > payload.exp;
        } catch {
            return true;
        }
    },
};
