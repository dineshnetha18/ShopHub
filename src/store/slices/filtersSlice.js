import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  category: '',
  minPrice: 0,
  maxPrice: 1000,
  rating: 0,
  search: '',
  sortBy: 'relevance',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setPriceRange: (state, action) => {
      state.minPrice = action.payload.min;
      state.maxPrice = action.payload.max;
    },

    setRating: (state, action) => {
      state.rating = action.payload;
    },

    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    clearFilters: (state) => {
      state.category = '';
      state.minPrice = 0;
      state.maxPrice = 1000;
      state.rating = 0;
      state.search = '';
      state.sortBy = 'relevance';
    },
  },
});

export const {
  setCategory,
  setPriceRange,
  setRating,
  setSearch,
  setSortBy,
  clearFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;