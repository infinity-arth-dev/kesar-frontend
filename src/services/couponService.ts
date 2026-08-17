import { fetchApi } from './api';
import { Coupon } from '../types';

export interface ValidateCouponResponse {
  valid: boolean;
  coupon?: Coupon;
  discountAmount?: number;
  message?: string;
}

export const couponService = {
  getCoupons: async (): Promise<Coupon[]> => {
    try {
      const res = await fetchApi('/api/coupons');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching coupons:', error);
      return [];
    }
  },

  validateCoupon: async (code: string, subtotal: number): Promise<ValidateCouponResponse> => {
    try {
      const res = await fetchApi(
        `/api/coupons/validate?code=${encodeURIComponent(code)}&subtotal=${subtotal}`
      );
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return { valid: false, message: errorData.message || 'Invalid coupon code' };
      }
      return await res.json();
    } catch (error) {
      console.error('Error validating coupon:', error);
      return { valid: false, message: 'Failed to validate coupon' };
    }
  },

  createCoupon: async (couponData: any): Promise<Coupon | null> => {
    try {
      const res = await fetchApi('/api/coupons', {
        method: 'POST',
        body: JSON.stringify(couponData),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error creating coupon:', error);
      return null;
    }
  },

  toggleCouponStatus: async (couponId: string, isActive: boolean): Promise<boolean> => {
    try {
      const res = await fetchApi(`/api/coupons/${couponId}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive }),
      });
      return res.ok;
    } catch (error) {
      console.error(`Error toggling coupon (${couponId}):`, error);
      return false;
    }
  },

  deleteCoupon: async (couponId: string): Promise<boolean> => {
    try {
      const res = await fetchApi(`/api/coupons/${couponId}`, {
        method: 'DELETE',
      });
      return res.ok;
    } catch (error) {
      console.error(`Error deleting coupon (${couponId}):`, error);
      return false;
    }
  },
};
