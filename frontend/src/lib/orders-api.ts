import { apiClient } from "./api-client";

export interface OrderItem {
  productId: string;
  quantity: number;
  priceAtOrder?: number;
  product?: {
    name: string;
    imageUrls: string[];
  };
}

export interface Order {
  id: string;
  userId: string;
  status: string;
  totalAmount: number;
  items: OrderItem[];
  shippingLine1: string;
  shippingCity: string;
  shippingState: string;
  shippingPostal: string;
  shippingCountry: string;
  createdAt: string;
  updatedAt: string;
  payments?: Payment[];
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  currency: string;
  status: string;
  stripePaymentIntentId?: string;
  createdAt: string;
}

export interface OrderEvent {
  id: string;
  orderId: string;
  type: string;
  note: string;
  createdAt: string;
}

export const ordersApi = {
  create: (data: {
    items: { productId: string; quantity: number }[];
    shippingLine1: string;
    shippingCity: string;
    shippingState: string;
    shippingPostal: string;
    shippingCountry: string;
  }) => apiClient.post<{ success: boolean; data: Order }>("/orders", data),

  list: () => apiClient.get<{ success: boolean; data: Order[] }>("/orders"),

  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: Order }>(`/orders/${id}`),

  cancel: (id: string) =>
    apiClient.post<{ success: boolean; data: Order }>(`/orders/${id}/cancel`),

  updateStatus: (id: string, status: string, note?: string) =>
    apiClient.patch(`/orders/${id}/status`, { status, note }),

  getEvents: (id: string) =>
    apiClient.get<{ success: boolean; data: OrderEvent[] }>(`/orders/${id}/events`),
};

export const paymentsApi = {
  createIntent: (orderId: string, currency: string = "INR") =>
    apiClient.post<{
      success: boolean;
      data: { paymentId: string; intentId: string; clientSecret: string };
    }>("/payments/intent", { orderId, currency }),

  confirm: (orderId: string, stripePaymentIntentId: string) =>
    apiClient.post<{ success: boolean; data: Payment }>("/payments/confirm", {
      orderId,
      stripePaymentIntentId,
    }),

  list: () => apiClient.get<{ success: boolean; data: Payment[] }>("/payments"),

  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: Payment }>(`/payments/${id}`),

  refund: (id: string, reason: string) =>
    apiClient.post(`/payments/${id}/refund`, { reason }),
};
