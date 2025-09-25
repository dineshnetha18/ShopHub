import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: JSON.parse(localStorage.getItem('cart') || '[]'),
  total: 0,
  totalItems: 0,
  promoCode: '',
  promoDiscount: 0,
};

// Calculate totals helper
const calculateTotals = (items) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.total, 0);
  return { totalItems, total };
};

// Initialize totals
const { totalItems, total } = calculateTotals(initialState.items);
initialState.totalItems = totalItems;
initialState.total = total;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.total = existingItem.quantity * existingItem.price * (1 - existingItem.discountPercentage / 100);
      } else {
        const newItem = {
          ...action.payload,
          quantity: 1,
          total: action.payload.price * (1 - action.payload.discountPercentage / 100),
        };
        state.items.push(newItem);
      }

      const totals = calculateTotals(state.items);
      state.totalItems = totals.totalItems;
      state.total = totals.total;

      localStorage.setItem('cart', JSON.stringify(state.items));
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);

      if (item && quantity > 0) {
        item.quantity = quantity;
        item.total = item.quantity * item.price * (1 - item.discountPercentage / 100);

        const totals = calculateTotals(state.items);
        state.totalItems = totals.totalItems;
        state.total = totals.total;

        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);

      const totals = calculateTotals(state.items);
      state.totalItems = totals.totalItems;
      state.total = totals.total;

      localStorage.setItem('cart', JSON.stringify(state.items));
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.totalItems = 0;
      state.promoCode = '';
      state.promoDiscount = 0;
      localStorage.removeItem('cart');
    },

    applyPromoCode: (state, action) => {
      const code = action.payload.toLowerCase();

      // Simple promo code logic (fake)
      const promoCodes = {
        'save10': 10,
        'welcome20': 20,
        'first15': 15,
      };

      if (promoCodes[code]) {
        state.promoCode = action.payload;
        state.promoDiscount = promoCodes[code];
      } else {
        state.promoCode = '';
        state.promoDiscount = 0;
      }
    },

    removePromoCode: (state) => {
      state.promoCode = '';
      state.promoDiscount = 0;
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  applyPromoCode,
  removePromoCode,
} = cartSlice.actions;

export default cartSlice.reducer;