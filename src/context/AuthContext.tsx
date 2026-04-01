'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/authService';
import { Rol } from '@/types/auth';

interface AuthUser {
    email: string;
    rol: Rol;
}

interface AuthContextType {
    user: AuthUser | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

function parseJWT(token: string): { sub: string; roles?: string[] } | null {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Al cargar la app, verificar si hay token guardado
        const token = authService.getToken();
        if (token) {
            const payload = parseJWT(token);
            if (payload) {
                const rol = (payload.roles?.[0] ?? 'OPERADOR') as Rol;
                setUser({ email: payload.sub, rol });
            }
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        const tokens = await authService.login({ email, password });
        authService.saveTokens(tokens);
        const payload = parseJWT(tokens.token);
        if (payload) {
            const rol = (payload.roles?.[0] ?? 'OPERADOR') as Rol;
            setUser({ email: payload.sub, rol });
        }
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                login,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de <AuthProvider>');
    }
    return context;
}
