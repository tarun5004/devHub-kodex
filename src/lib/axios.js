import axios from "axios";
import { env } from "./env";
import { queryClient } from "./react-query";
import { refreshToken } from "@/features/auth/services/auth.services";
import { queryKeys } from "@/shared/constants/query-keys";

const axiosInstance = axios.create({
  baseURL: env.API_URL,
  withCredentials: true,
  env: {
    NODE_ENV: env.NODE_ENV,
  },
});

axiosInstance.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    const isRefreshRequest = originalRequest?.url?.includes(
      "/auth/refresh-token",
    );
    const isMeRequest = originalRequest?.url?.includes("/auth/me");
    const hasUser = !!queryClient.getQueryData(queryKeys.me);

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshRequest &&
      !isMeRequest &&
      hasUser
    ) {
      originalRequest._retry = true;

      try {
        await refreshToken();
        await queryClient.invalidateQueries({ queryKey: queryKeys.me });
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        queryClient.setQueryData(queryKeys.me, null);
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
