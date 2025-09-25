import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../store/slices/productsSlice';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import heroImage from '../assets/hero-banner.jpg';

const Home = () => {
  const dispatch = useDispatch();
  const { featuredProducts, categories, loading } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 12 }));
    dispatch(fetchCategories());
  }, [dispatch]);

useEffect(() =>{
  window.scrollTo(0, 0);
},[dispatch, loading])
  

  const formatCategoryName = (slug) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  if (loading && featuredProducts.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-32 pb-32">
      
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury lifestyle collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-luxury opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div className="max-w-4xl space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-luxury-white leading-tight">
               Welcome to
              <span className="block text-brand-accent">Shop HUB</span>
            </h1>
            <p className="text-xl md:text-2xl text-luxury-white/90 leading-relaxed max-w-2xl mx-auto">
              Discover exceptional products crafted for those who appreciate the finest things in life
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Link to="/products">
                <button className="px-10 py-4 bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold text-lg rounded-2xl shadow-luxury-gold transition-all duration-300 hover:scale-105 hover:shadow-luxury-strong">
                  Explore Collection
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold text-text-primary">
            Curated Collections
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Explore our thoughtfully curated collections, each piece selected for its exceptional quality and timeless appeal
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {Object.keys(categoryImageMap).map((slug, index) => {
            // Find product thumbnail if available
            const productForCategory = featuredProducts.find(product => product.category === slug);
            // Use categoryImageMap first, fallback to product thumbnail
            const imageUrl = categoryImageMap[slug] || productForCategory?.thumbnail;

            return (
              <Link key={slug} to={`/products?category=${slug}`}>
                <div className="group bg-surface-primary rounded-3xl p-8 shadow-luxury-soft hover:shadow-luxury-medium transition-all duration-500 hover:-translate-y-2 text-center">
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-luxury-medium overflow-hidden"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: 'scale-in 0.6s ease-out forwards',
                    }}
                  >
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={formatCategoryName(slug)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-luxury-white font-bold text-3xl">
                        {formatCategoryName(slug).charAt(0)}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-text-primary group-hover:text-brand-accent transition-colors duration-300">
                    {formatCategoryName(slug)}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Exceptional Finds Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 space-y-6 lg:space-y-0">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold text-text-primary">
              Exceptional Finds
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl leading-relaxed">
              Handpicked selections that represent the pinnacle of craftsmanship and design
            </p>
          </div>
          <Link to="/products">
            <button className="px-8 py-4 border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-luxury-black font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-105">
              View All Products
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.slice(0, 8).map((product, index) => (
            <div
              key={product.id}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'slide-up 0.8s ease-out forwards',
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-luxury">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold text-luxury-white">
              Stay Connected
            </h2>
            <p className="text-xl text-luxury-white/90 leading-relaxed">
              Be the first to discover new arrivals, exclusive collections, and special events
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto pt-8">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-2xl bg-luxury-white text-luxury-black placeholder:text-text-muted focus:outline-none focus:ring-4 focus:ring-brand-accent/30 text-lg"
              />
              <button className="px-8 py-4 bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold text-lg rounded-2xl shadow-luxury-gold transition-all duration-300 hover:scale-105">
                Subscribe
              </button>
            </div>
            <p className="text-luxury-white/70 text-sm">
              Join over 50,000 discerning customers worldwide
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

export const categoryImageMap = {
  'beauty': 'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
  'fragrances': 'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
  'furniture': 'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp',
  'groceries': 'https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp',
  'home-decoration': 'https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/thumbnail.webp',
  'kitchen-accessories': 'https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/thumbnail.webp',
};