import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productApi } from '../../services/api';

const initialState = {
  products: [],
  featuredProducts: [],
  categories: [],
  currentProduct: null,
  loading: false,
  error: null,
  totalProducts: 0,
  wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
};

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ limit = 30, skip = 0 } = {}) => {
    const response = await productApi.getAllProducts(limit, skip);
    return response;
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id) => {
    const response = await productApi.getProductById(id);
    return response;
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async () => {
    const response = await productApi.getCategories();
    return response;
  }
);

export const searchProducts = createAsyncThunk(
  'products/searchProducts',
  async (query) => {
    const response = await productApi.searchProducts(query);
    return response;
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async (category) => {
    const response = await productApi.getProductsByCategory(category);
    return response;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const productId = action.payload;
      const index = state.wishlist.indexOf(productId);

      if (index > -1) {
        state.wishlist.splice(index, 1);
      } else {
        state.wishlist.push(productId);
      }

      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.totalProducts = action.payload.total;

        // Set featured products (first 8 products)
        if (state.featuredProducts.length === 0) {
          state.featuredProducts = action.payload.products.slice(0, 8);
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })

      // Fetch product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch product';
      })

      // Fetch categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })

      // Search products
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.products = action.payload.products;
        state.totalProducts = action.payload.total;
      })

      // Fetch products by category
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.products = action.payload.products;
        state.totalProducts = action.payload.total;
      });
  },
});

export const { toggleWishlist, clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;