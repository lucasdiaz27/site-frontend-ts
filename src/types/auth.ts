export type Rol = 'ADMIN' | 'OPERADOR' | 'DENUNCIANTE';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    name: string;
    apellido: string;
    rol: Rol;
    documento: string;
    telefono: string;
    cp: string;
    localidad: string;
    domicilio: string;
}

export interface AuthResponse {
    token: string;
    refreshToken: string;
}

export interface JwtPayload {
    sub: string; // email
    iat: number;
    exp: number;
    roles?: string[];
}

export interface Usuario {
    id: number;
    email: string;
    nombre: string;
    apellido: string;
    rol: Rol;
    documento: string;
    telefono: string;
    cp: string;
    localidad: string;
    domicilio: string;
}
