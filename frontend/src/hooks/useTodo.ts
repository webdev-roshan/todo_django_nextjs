import axiosInstance from "@/lib/axios";
import { AxiosError } from "axios";
import {
    TodoCreateData,
    TodoListResponse,
    TodoResponse,
    TodoUpdateData
} from "@/types/todo";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";


const getTodos = async (): Promise<TodoListResponse> => {
    const response = await axiosInstance.get<TodoListResponse>("todos/");
    return response.data;
}

const postTodos = async (data: TodoCreateData): Promise<TodoResponse> => {
    const response = await axiosInstance.post<TodoResponse>("todos/", data);
    return response.data;
}

const getTodo = async (id: number): Promise<TodoResponse> => {
    const response = await axiosInstance.get<TodoResponse>(`todo/${id}/`);
    return response.data;
}

const deleteTodos = async (id: number): Promise<{ message: string }> => {
    const response = await axiosInstance.delete(`todo/${id}/`);
    return response.data;
}

const updateTodos = async (data: TodoUpdateData): Promise<TodoResponse> => {
    const { id, ...rest } = data;
    const response = await axiosInstance.put<TodoResponse>(`todo/${id}/`, rest);
    return response.data;
}


export const useTodos = () => {
    return useQuery<TodoListResponse, AxiosError>({
        queryKey: ['todos'],
        queryFn: getTodos,
    });
}

export const usePostTodos = () => {
    const queryClient = useQueryClient();
    return useMutation<TodoResponse, AxiosError, TodoCreateData>({
        mutationFn: postTodos,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
    });
}

export const useTodo = (id: number) => {
    return useQuery<TodoResponse, AxiosError>({
        queryKey: ['todo', id],
        queryFn: () => getTodo(id),
    });
}

export const useDeleteTodos = () => {
    const queryClient = useQueryClient();
    return useMutation<{ message: string }, AxiosError, number>({
        mutationFn: deleteTodos,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
    });
}

export const useUpdateTodos = () => {
    const queryClient = useQueryClient();
    return useMutation<TodoResponse, AxiosError, TodoUpdateData>({
        mutationFn: updateTodos,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
    });
}
