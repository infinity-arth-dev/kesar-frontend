import { fetchApi } from './api';
import { Review } from '../types';

export const reviewService = {
  getReviewsByProduct: async (productId: string): Promise<Review[]> => {
    try {
      const res = await fetchApi(`/api/reviews?productId=${productId}`);
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error(`Error fetching reviews for product (${productId}):`, error);
      return [];
    }
  },

  getAllReviews: async (): Promise<Review[]> => {
    try {
      const res = await fetchApi('/api/reviews');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching all reviews:', error);
      return [];
    }
  },

  createReview: async (reviewData: Partial<Review>): Promise<Review | null> => {
    try {
      const res = await fetchApi('/api/reviews', {
        method: 'POST',
        body: JSON.stringify(reviewData),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error submitting review:', error);
      return null;
    }
  },
};
