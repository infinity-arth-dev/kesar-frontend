import { fetchApi } from './api';
import { CmsPage } from '../types';

export const cmsService = {
  getCmsPage: async (slug: string): Promise<CmsPage | null> => {
    try {
      const res = await fetchApi(`/api/cms/${slug}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error(`Error fetching CMS page (${slug}):`, error);
      return null;
    }
  },
};
