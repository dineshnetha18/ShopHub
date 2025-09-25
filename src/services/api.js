import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const productApi = {
  getAllProducts: async (limit = 30, skip = 0) => {
    const response = await api.get(`/products?limit=${limit}&skip=${skip}`);
    return response.data;
  },

  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getProductsByCategory: async (category) => {
    const response = await api.get(`/products/category/${category}`);
    return response.data;
  },

  searchProducts: async (query) => {
    const response = await api.get(`/products/search?q=${query}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/products/categories');
    return response.data;
  },
};

export const cartApi = {
  getUserCart: async (userId) => {
    const response = await api.get(`/carts/user/${userId}`);
    return response.data.carts[0] || { id: 0, products: [], total: 0, discountedTotal: 0, userId, totalProducts: 0, totalQuantity: 0 };
  },

  addUserCart: async (userId, products) => {
    const response = await api.post('/carts/add', {
      userId,
      products,
    });
    return response.data;
  },
};

export default api;