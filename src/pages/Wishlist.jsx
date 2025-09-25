import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { HeartIcon } from '@heroicons/react/24/outline';
import { fetchProducts } from '../store/slices/productsSlice';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { wishlist, products, featuredProducts } = useSelector((state) => state.products);

  useEffect(() => {
    if (products.length === 0 && featuredProducts.length === 0) {
      dispatch(fetchProducts({ limit: 100 })); 
    }
  }, [dispatch, products.length, featuredProducts.length]);


  useEffect(() =>{
    window.scrollTo(0, 0);
  },[dispatch]);

  const allProducts = [...featuredProducts, ...products];
  const uniqueProducts = allProducts.filter(
    (product, index, self) => index === self.findIndex((p) => p.id === product.id)
  );
  const wishlistedProducts = uniqueProducts.filter((product) => wishlist.includes(product.id));

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <HeartIcon className="h-24 w-24 text-text-muted mb-6" />
        <h1 className="text-3xl font-bold text-text-primary mb-2">Your Wishlist is Empty</h1>
        <p className="text-lg text-text-secondary mb-8 max-w-md">
          Looks like you haven't added anything yet. Start exploring and save your favorite items!
        </p>
        <Link to="/products">
          <button className="px-8 py-4 bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold text-lg rounded-2xl shadow-luxury-gold transition-all duration-300 hover:scale-105">
            Explore Products
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary">Your Wishlist</h1>
          <p className="text-xl text-text-secondary">
            {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'item' : 'items'} you love
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlistedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;