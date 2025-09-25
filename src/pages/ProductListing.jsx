import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, searchProducts, fetchProductsByCategory } from '../store/slices/productsSlice';
import { setCategory, setSearch, setSortBy, clearFilters } from '../store/slices/filtersSlice';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FunnelIcon, XMarkIcon, MagnifyingGlassIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const dispatch = useDispatch();
  const { products, categories, loading, totalProducts } = useSelector(state => state.products);
  const { category, search, sortBy } = useSelector(state => state.filters);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    if (categoryParam) {
      dispatch(setCategory(categoryParam));
      dispatch(fetchProductsByCategory(categoryParam));
    } else if (searchParam) {
      dispatch(setSearch(searchParam));
      dispatch(searchProducts(searchParam));
      setLocalSearch(searchParam);
    } else {
      dispatch(fetchProducts({ limit: 20 }));
    }
  }, [searchParams, dispatch]);

  useEffect(() =>{
    window.scrollTo(0, 0);
  },[searchParams, dispatch])

  const handleCategoryFilter = (selectedCategory) => {
    if (selectedCategory === 'all') {
      dispatch(clearFilters());
      setSearchParams({});
      dispatch(fetchProducts({ limit: 20 }));
    } else {
      dispatch(setCategory(selectedCategory));
      setSearchParams({ category: selectedCategory });
      dispatch(fetchProductsByCategory(selectedCategory));
    }
    setShowFilters(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      dispatch(setSearch(localSearch.trim()));
      setSearchParams({ search: localSearch.trim() });
      dispatch(searchProducts(localSearch.trim()));
    }
  };

  const handleSort = (sortOption) => {
    dispatch(setSortBy(sortOption));
    setShowSortMenu(false);

    // Sorting is done here but sortedProducts is not used
    // Consider managing sorting in Redux or state if needed
    [...products].sort((a, b) => {
      switch (sortOption) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'newest':
          return b.id - a.id;
        default:
          return 0;
      }
    });
  };

  const formatCategoryName = (slug) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const clearAllFilters = () => {
    dispatch(clearFilters());
    setSearchParams({});
    setLocalSearch('');
    dispatch(fetchProducts({ limit: 20 }));
    setShowFilters(false);
  };

  const getSortLabel = (sortValue) => {
    switch (sortValue) {
      case 'price-low': return 'Price: Low to High';
      case 'price-high': return 'Price: High to Low';
      case 'newest': return 'Newest First';
      default: return 'Most Relevant';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary">
              {category ? formatCategoryName(category) : search ? `"${search}"` : 'All Products'}
            </h1>
            <p className="text-xl text-text-secondary">
              {totalProducts} exceptional {totalProducts === 1 ? 'product' : 'products'} found
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Filter Toggle */}
            <button
              className="lg:hidden flex items-center space-x-2 px-6 py-3 bg-surface-primary border-2 border-border-light rounded-2xl hover:border-brand-accent transition-colors duration-300"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FunnelIcon className="h-5 w-5" />
              <span className="font-medium">Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                className="flex items-center space-x-2 px-6 py-3 bg-surface-primary border-2 border-border-light rounded-2xl hover:border-brand-accent transition-colors duration-300 min-w-[200px] justify-between"
                onClick={() => setShowSortMenu(!showSortMenu)}
              >
                <span className="font-medium">{getSortLabel(sortBy)}</span>
                <ChevronDownIcon className={`h-4 w-4 transition-transform duration-300 ${showSortMenu ? 'rotate-180' : ''}`} />
              </button>

              {showSortMenu && (
                <div className="absolute top-full right-0 mt-2 w-full bg-surface-primary border border-border-light rounded-2xl shadow-luxury-medium z-10 overflow-hidden">
                  {[
                    { value: 'relevance', label: 'Most Relevant' },
                    { value: 'price-low', label: 'Price: Low to High' },
                    { value: 'price-high', label: 'Price: High to Low' },
                    { value: 'newest', label: 'Newest First' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      className="w-full text-left px-4 py-3 hover:bg-surface-secondary transition-colors duration-300 font-medium"
                      onClick={() => handleSort(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <div className={`lg:w-80 space-y-8 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            {/* Search */}
            <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft">
              <h3 className="font-bold text-2xl text-text-primary mb-6">Search</h3>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-muted" />
                  <input
                    type="search"
                    placeholder="Search products..."
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-surface-secondary border border-border-light rounded-2xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-semibold py-3 rounded-2xl transition-colors duration-300"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Categories */}
            <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft">
              <h3 className="font-bold text-2xl text-text-primary mb-6">Categories</h3>
              <div className="space-y-3">
                <button
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors duration-300 ${
                    !category 
                      ? 'bg-brand-accent text-luxury-black' 
                      : 'hover:bg-surface-secondary text-text-primary'
                  }`}
                  onClick={() => handleCategoryFilter('all')}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors duration-300 ${
                      category === cat.slug 
                        ? 'bg-brand-accent text-luxury-black' 
                        : 'hover:bg-surface-secondary text-text-primary'
                    }`}
                    onClick={() => handleCategoryFilter(cat.slug)}
                  >
                    {formatCategoryName(cat.slug)}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Filters */}
            {(category || search) && (
              <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft">
                <h3 className="font-bold text-2xl text-text-primary mb-6">Active Filters</h3>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    {category && (
                      <div className="flex items-center gap-2 bg-surface-secondary px-4 py-2 rounded-xl">
                        <span className="text-text-primary font-medium">{formatCategoryName(category)}</span>
                        <button 
                          onClick={() => handleCategoryFilter('all')}
                          className="text-text-muted hover:text-text-primary transition-colors duration-300"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    {search && (
                      <div className="flex items-center gap-2 bg-surface-secondary px-4 py-2 rounded-xl">
                        <span className="text-text-primary font-medium">Search: {search}</span>
                        <button 
                          onClick={clearAllFilters}
                          className="text-text-muted hover:text-text-primary transition-colors duration-300"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={clearAllFilters}
                    className="w-full border-2 border-border-light hover:border-brand-accent text-text-primary font-semibold py-3 rounded-2xl transition-colors duration-300"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-32">
                <LoadingSpinner size="lg" />
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    style={{ 
                      animationDelay: `${index * 100}ms`,
                      animation: 'fade-in 0.8s ease-out forwards' 
                    }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-32 space-y-8">
                <div className="text-8xl">🔍</div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-text-primary">
                    No products found
                  </h3>
                  <p className="text-xl text-text-secondary max-w-md mx-auto leading-relaxed">
                    We couldn't find any products matching your criteria. Try adjusting your search or filters.
                  </p>
                </div>
                <button 
                  onClick={clearAllFilters}
                  className="px-8 py-4 bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-105"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;