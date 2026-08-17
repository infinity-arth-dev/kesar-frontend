import { fetchApi } from './api';
import { Product, Category } from '../types';

export const productService = {
  getProducts: async (params?: { category?: string; isBestSeller?: boolean; sort?: string; maxPrice?: number; search?: string }): Promise<Product[]> => {
    try {
      const queryParams = new URLSearchParams();
      if (params?.category) queryParams.append('category', params.category);
      if (params?.isBestSeller) queryParams.append('isBestSeller', 'true');
      if (params?.sort) queryParams.append('sort', params.sort);
      if (params?.maxPrice !== undefined) queryParams.append('maxPrice', params.maxPrice.toString());
      if (params?.search) queryParams.append('search', params.search);
      
      const queryString = queryParams.toString();
      const endpoint = `/api/products${queryString ? `?${queryString}` : ''}`;
      
      const res = await fetchApi(endpoint);
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  getProductBySlug: async (slug: string): Promise<Product | null> => {
    try {
      const res = await fetchApi(`/api/products/${slug}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error(`Error fetching product by slug (${slug}):`, error);
      return null;
    }
  },

  getCategories: async (): Promise<Category[]> => {
    try {
      const res = await fetchApi('/api/categories');
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  createProduct: async (productData: any): Promise<Product | null> => {
    try {
      const res = await fetchApi('/api/products', {
        method: 'POST',
        body: JSON.stringify(productData),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error('Error creating product:', error);
      return null;
    }
  },

  updateProduct: async (id: string, productData: any): Promise<Product | null> => {
    try {
      const res = await fetchApi(`/api/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(productData),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error(`Error updating product (${id}):`, error);
      return null;
    }
  },

  deleteProduct: async (id: string): Promise<boolean> => {
    try {
      const res = await fetchApi(`/api/products/${id}`, {
        method: 'DELETE',
      });
      return res.ok;
    } catch (error) {
      console.error(`Error deleting product (${id}):`, error);
      return false;
    }
  },
};
