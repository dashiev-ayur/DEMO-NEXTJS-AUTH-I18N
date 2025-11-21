"use client";
import { LogoutResponse } from "@/models/Session/types";
import { http } from "@/shared/http";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

const useLogout = () => {
  return useMutation<
    LogoutResponse,
    AxiosError,
    void
  >({
    mutationFn: async () => {
      const res = await http.post<LogoutResponse>("/api/logout");
      return res.data;
    },
    onSuccess: (data, variables, context) => {
      toast.success("Вы вышли!");
    },
    onError: (error, variables, context) => {
      toast.error((error.response?.data as { error: string }).error || "Ошибка выхода!");
    },
  });
};

export default useLogout;