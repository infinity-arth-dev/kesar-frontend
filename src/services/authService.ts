import { fetchApi } from './api';
import { User } from '../types';

export interface AuthResponse {
  user: User;
  token: string;
}

export const authService = {
  login: async (payload: { email: string; password?: string; otp?: string }): Promise<AuthResponse | null> => {
    try {
      const res = await fetchApi('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error in login:', error);
      return null;
    }
  },

  register: async (payload: { name: string; email: string; phone?: string; password?: string }): Promise<AuthResponse | null> => {
    try {
      const res = await fetchApi('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error in register:', error);
      return null;
    }
  },

  getCurrentUser: async (): Promise<User | null> => {
    try {
      const res = await fetchApi('/api/auth/me');
      if (!res.ok) return null;
      const data = await res.json();
      return data.user || data || null;
    } catch (error) {
      console.error('Error fetching current user:', error);
      return null;
    }
  },

  sendOtp: async (phone: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const res = await fetchApi('/api/auth/send-otp', {
        method: 'POST',
        body: JSON.stringify({ phone }),
      });
      if (!res.ok) return { success: false, message: 'Failed to send OTP' };
      const data = await res.json();
      return { success: true, ...data };
    } catch (error) {
      console.error('Error sending OTP:', error);
      return { success: false, message: 'Server error' };
    }
  },

  verifyOtp: async (phone: string, otp: string): Promise<AuthResponse | null> => {
    try {
      const res = await fetchApi('/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, otp }),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error verifying OTP:', error);
      return null;
    }
  },

  recoverPassword: async (email: string): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetchApi('/api/auth/recover', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return { success: false, message: data.message || 'Failed to send recovery link' };
      return { success: true, message: data.message || 'Recovery email sent' };
    } catch (error) {
      console.error('Error recovering password:', error);
      return { success: false, message: 'Failed to send recovery link' };
    }
  },

  updateAddress: async (userId: string, address: any): Promise<User | null> => {
    try {
      const res = await fetchApi('/api/auth/address', {
        method: 'POST',
        body: JSON.stringify({ userId, address }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.user || null;
    } catch (error) {
      console.error('Error updating address:', error);
      return null;
    }
  },
};
