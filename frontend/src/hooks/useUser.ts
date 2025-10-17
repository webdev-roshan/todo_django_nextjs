import { useQuery } from "@tanstack/react-query";
import { User } from "@/types/auth";
import axiosInstance from "@/lib/axios";
import { AxiosError } from "axios";

const fetchUserProfile = async (): Promise<User> => {
    const repsonse = await axiosInstance.get<User>("/auth/profile/")
    return repsonse.data
}

export const useProfile = () => {
    return useQuery<User, AxiosError>({
        queryKey: ['me'],
        queryFn: fetchUserProfile,
        retry: false
    })
}