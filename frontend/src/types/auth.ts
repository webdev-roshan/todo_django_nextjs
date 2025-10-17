export interface RegisterData {
    fullname: string;
    email: string;
    password: string;
    date_of_birth?: string;
    gender: 'M' | 'F' | 'O';
}

export interface LoginData {
    email: string;
    password: string;
}

export interface User {
    id: number;
    fullname: string;
    email: string;
    date_of_birth?: string;
    gender: 'M' | 'F' | 'O';
}

export interface AuthResponse {
    user: User;
    message: string;
}