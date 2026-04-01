import api from '@/lib/api';
import { AuthResponse, LoginRequest, RegisterRequest } from '@/types/auth';

export const authService = {
    login: async (data: LoginRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/login', data);
        return response.data;
    },

    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/register', data);
        return response.data;
    },

    logout: async (): Promise<void> => {
        await api.post('/auth/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
    },

    refreshToken: async (): Promise<AuthResponse> => {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await api.post<AuthResponse>(
            '/auth/refresh',
            {},
            { headers: { Authorization: `Bearer ${refreshToken}` } }
        );
        return response.data;
    },

    saveTokens: (tokens: AuthResponse): void => {
        localStorage.setItem('token', tokens.token);
        localStorage.setItem('refreshToken', tokens.refreshToken);
    },

    getToken: (): string | null => localStorage.getItem('token'),

    isLoggedIn: (): boolean => !!localStorage.getItem('token'),

    clearTokens: (): void => {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
    },
};
