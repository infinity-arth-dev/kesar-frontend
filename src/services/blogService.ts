import { fetchApi } from './api';
import { BlogPost } from '../types';

export const blogService = {
  getBlogs: async (): Promise<BlogPost[]> => {
    try {
      const res = await fetchApi('/api/blogs');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching blogs:', error);
      return [];
    }
  },

  getBlogBySlug: async (slug: string): Promise<BlogPost | null> => {
    try {
      const res = await fetchApi(`/api/blogs/${slug}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error(`Error fetching blog (${slug}):`, error);
      return null;
    }
  },
};
