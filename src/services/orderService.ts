import { fetchApi } from './api';
import { Order, OrderStatus } from '../types';

export const orderService = {
  createOrder: async (orderData: any): Promise<Order | null> => {
    try {
      const res = await fetchApi('/api/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error creating order:', error);
      return null;
    }
  },

  getOrderById: async (orderId: string): Promise<Order | null> => {
    try {
      const res = await fetchApi(`/api/orders/${orderId}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error(`Error fetching order (${orderId}):`, error);
      return null;
    }
  },

  getUserOrders: async (userId: string): Promise<Order[]> => {
    try {
      const res = await fetchApi(`/api/orders/user/${userId}`);
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error(`Error fetching user orders (${userId}):`, error);
      return [];
    }
  },

  getAllOrders: async (): Promise<Order[]> => {
    try {
      const res = await fetchApi('/api/orders');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching all orders:', error);
      return [];
    }
  },

  updateOrderStatus: async (orderId: string, status: OrderStatus): Promise<boolean> => {
    try {
      const res = await fetchApi(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      return res.ok;
    } catch (error) {
      console.error(`Error updating order status (${orderId}):`, error);
      return false;
    }
  },
};
