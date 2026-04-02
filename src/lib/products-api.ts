import { apiClient } from "./api-client";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  status: "DRAFT" | "ACTIVE" | "INACTIVE";
  imageUrls: string[];
  tags: string[];
  sellerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  status?: string;
  sellerId?: string;
  tag?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

interface ProductListResponse {
  success: boolean;
  data: Product[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const productsApi = {
  list: (filters?: ProductFilters) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          params.set(key, String(value));
        }
      });
    }
    const qs = params.toString();
    return apiClient.get<ProductListResponse>(`/products${qs ? `?${qs}` : ""}`);
  },

  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: Product }>(`/products/${id}`),

  create: (data: Partial<Product>) =>
    apiClient.post<{ success: boolean; data: Product }>("/products", data),

  update: (id: string, data: Partial<Product>) =>
    apiClient.patch<{ success: boolean; data: Product }>(`/products/${id}`, data),

  updateStatus: (id: string, status: string) =>
    apiClient.patch(`/products/${id}/status`, { status }),

  delete: (id: string) => apiClient.delete(`/products/${id}`),
};
