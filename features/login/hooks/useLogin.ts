"use client";
import { LoginResponse } from "@/models/Session/types";
import { http } from "@/shared/http";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

const useLogin = () => {
  
  return useMutation<
    LoginResponse,
    AxiosError,
    { login: string; password: string }
  >({
    mutationFn: async ({ login, password }) => {
      const res = await http.post<LoginResponse>("/api/login", { login, password });
      return res.data;
    },
    onSuccess: (data, variables, context) => {
      toast.success("Авторизация успешна!");
    },
    onError: (error, variables, context) => {
      toast.error((error.response?.data as { error: string }).error || "Ошибка авторизации!");
    },
  });
};

export default useLogin;