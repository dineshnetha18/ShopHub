import { configureStore } from '@reduxjs/toolkit';
import productsSlice from './slices/productsSlice';
import cartSlice from './slices/cartSlice';
import filtersSlice from './slices/filtersSlice';

export const store = configureStore({
  reducer: {
    products: productsSlice,
    cart: cartSlice,
    filters: filtersSlice,
  },
});