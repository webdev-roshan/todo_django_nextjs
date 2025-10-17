import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';
import { RegisterData, LoginData, AuthResponse } from '@/types/auth';

const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/register/', data);
    return response.data;
};

const loginUser = async (data: LoginData): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/login/', data);
    return response.data;
};

const refreshToken = async (): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/refresh/');
    return response.data;
};


export const useRegister = () => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, any, RegisterData>({
        mutationFn: registerUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['me'] });
        },
    });
};

export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, any, LoginData>({
        mutationFn: loginUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['me'] });
        },
    });
};

export const useRefreshToken = () => {
    const queryClient = useQueryClient();

    return useMutation<AuthResponse, any, void>({
        mutationFn: refreshToken,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['me'] });
        },
    });
};
