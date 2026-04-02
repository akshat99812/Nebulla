import { apiClient } from "./api-client";

export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: User;
  };
}

export const authApi = {
  register: (name: string, email: string, password: string) =>
    apiClient.post<AuthResponse>("/auth/register", { name, email, password }),

  login: (email: string, password: string) =>
    apiClient.post<AuthResponse>("/auth/login", { email, password }),

  refresh: () => apiClient.post<AuthResponse>("/auth/refresh"),

  logout: () => apiClient.post("/auth/logout"),

  logoutAll: () => apiClient.post("/auth/logout-all"),
};

export const usersApi = {
  list: () => apiClient.get<{ success: boolean; data: User[] }>("/users"),

  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: User }>(`/users/${id}`),

  update: (id: string, data: { name?: string; email?: string }) =>
    apiClient.patch<{ success: boolean; data: User }>(`/users/${id}`, data),

  changePassword: (id: string, currentPassword: string, newPassword: string) =>
    apiClient.patch(`/users/${id}/password`, { currentPassword, newPassword }),

  delete: (id: string) => apiClient.delete(`/users/${id}`),
};
