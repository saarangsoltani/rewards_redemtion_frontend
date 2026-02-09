import { api } from './api';

interface LoginCredentials {
    email: string;
    password: string;
}

export interface User {
    email: string;
    rewards_points_balance: number;
};


export interface AuthResponse {
    token: string;
    user: {
        id: string;
        email: string;
        rewards_points_balance: string;
    };
}

export const authService = {
    login: (credentials: LoginCredentials) =>
        api.post<AuthResponse>('/auth/login', credentials)
};
