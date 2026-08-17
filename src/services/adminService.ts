import { fetchApi } from './api';
import { User, Review } from '../types';

export const adminService = {
  getCustomers: async (): Promise<User[]> => {
    try {
      const res = await fetchApi('/api/admin/customers');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching customers:', error);
      return [];
    }
  },

  getReviews: async (): Promise<Review[]> => {
    try {
      const res = await fetchApi('/api/reviews');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return [];
    }
  },
};
