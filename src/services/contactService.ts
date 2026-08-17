import { fetchApi } from './api';

export interface ContactMessagePayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status?: string;
}

export interface ContactMessage extends ContactMessagePayload {
  id: string;
  createdAt: string;
}

export const contactService = {
  sendContactMessage: async (payload: ContactMessagePayload): Promise<boolean> => {
    try {
      const res = await fetchApi('/api/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch (error) {
      console.error('Error sending contact message:', error);
      return false;
    }
  },

  getContactMessages: async (): Promise<ContactMessage[]> => {
    try {
      const res = await fetchApi('/api/admin/contact-messages');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching contact messages:', error);
      return [];
    }
  },

  deleteContactMessage: async (id: string): Promise<boolean> => {
    try {
      const res = await fetchApi(`/api/admin/contact-messages/${id}`, {
        method: 'DELETE',
      });
      return res.ok;
    } catch (error) {
      console.error(`Error deleting contact message (${id}):`, error);
      return false;
    }
  },

  updateContactMessageStatus: async (id: string, status: string): Promise<boolean> => {
    try {
      const res = await fetchApi(`/api/admin/contact-messages/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      return res.ok;
    } catch (error) {
      console.error(`Error updating contact message status (${id}):`, error);
      return false;
    }
  },
};
