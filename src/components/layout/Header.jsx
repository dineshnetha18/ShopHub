import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  ShoppingCartIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // No types needed in JS version
  const { totalItems } = useSelector((state) => state.cart);
  const { wishlist } = useSelector((state) => state.products);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-light bg-surface-primary/95 backdrop-blur-lg shadow-luxury-soft">
      <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-4 md:px-6 lg:px-8">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="h-10 w-10 rounded-xl bg-gradient-gold flex items-center justify-center shadow-luxury-gold">
            <span className="text-luxury-black font-bold text-xl">Sh</span>
          </div>
          <span className="font-bold text-2xl text-luxury-black group-hover:text-brand-accent transition-colors duration-300">
            ShopHub
          </span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-8">
          <Link to="/" className="text-text-secondary hover:text-brand-accent transition-colors duration-300 font-medium text-lg">Home</Link>
          <Link to="/products" className="text-text-secondary hover:text-brand-accent transition-colors duration-300 font-medium text-lg">Products</Link>
          {/* <Link to="/categories" className="text-text-secondary hover:text-brand-accent transition-colors duration-300 font-medium text-lg">Collections</Link> */}
        </nav>

        <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-muted" />
            <input
              type="search"
              placeholder="Search luxury products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-surface-secondary border border-border-light rounded-2xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
            />
          </div>
        </form>

        <div className="hidden lg:flex items-center space-x-4">
          <Link to="/profile">
            <button className="relative p-3 rounded-xl hover:bg-surface-secondary transition-colors duration-300 group">
              <UserIcon className="h-6 w-6 text-text-secondary group-hover:text-brand-accent transition-colors duration-300" />
            </button>
          </Link>
          <Link to="/wishlist">
            <button className="relative p-3 rounded-xl hover:bg-surface-secondary transition-colors duration-300 group">
              {wishlist.length > 0 ? (
                <HeartSolidIcon className="h-6 w-6 text-brand-rose" />
              ) : (
                <HeartIcon className="h-6 w-6 text-text-secondary group-hover:text-brand-rose transition-colors duration-300" />
              )}
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-brand-rose text-luxury-white text-xs font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
          </Link>
          <Link to="/cart">
            <button className="relative p-3 rounded-xl hover:bg-surface-secondary transition-colors duration-300 group">
              <ShoppingCartIcon className="h-6 w-6 text-text-secondary group-hover:text-brand-accent transition-colors duration-300" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-brand-accent text-luxury-black text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </Link>
        </div>
        <div className="flex items-center space-x-2 lg:hidden">
          <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>
    <button className="flex items-center space-x-1 px-1.5 py-1.5 rounded-xl bg-surface-secondary hover:bg-luxury-gray transition-colors duration-300">
      <ShoppingCartIcon className="h-5 w-5 text-text-secondary" />
      <sup className="text-text-primary text-[0.7rem]">{totalItems}</sup>
    </button>
  </Link>
  <button
    className="p-3 rounded-xl hover:bg-surface-secondary transition-colors duration-300"
    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
  >
    {isMobileMenuOpen ? (
      <XMarkIcon className="h-6 w-6 text-text-primary" />
    ) : (
      <Bars3Icon className="h-6 w-6 text-text-primary" />
    )}
  </button>
</div>

      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border-light bg-surface-primary shadow-luxury-medium">
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-muted" />
                <input
                  type="search"
                  placeholder="Search luxury products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-surface-secondary border border-border-light rounded-2xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                />
              </div>
            </form>
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-text-primary hover:text-brand-accent transition-colors duration-300 text-lg font-medium py-3"
                onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link to="/products" className="text-text-primary hover:text-brand-accent transition-colors duration-300 text-lg font-medium py-3"
                onClick={() => setIsMobileMenuOpen(false)}>
                Products
              </Link>
              <Link to="/categories" className="text-text-primary hover:text-brand-accent transition-colors duration-300 text-lg font-medium py-3"
                onClick={() => setIsMobileMenuOpen(false)}>
                Collections
              </Link>
              <Link to="/profile" className="text-text-primary hover:text-brand-accent transition-colors duration-300 text-lg font-medium py-3"
                onClick={() => setIsMobileMenuOpen(false)}>
                My Profile
              </Link>
            </nav>
            <div className="flex items-center justify-between pt-6 border-t border-border-light">
              <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-surface-secondary hover:bg-luxury-gray transition-colors duration-300">
                  <HeartIcon className="h-5 w-5 text-text-secondary" />
                  <span className="text-text-primary font-medium">Wishlist ({wishlist.length})</span>
                </button>
              </Link>
              <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-surface-secondary hover:bg-luxury-gray transition-colors duration-300">
                  <ShoppingCartIcon className="h-5 w-5 text-text-secondary" />
                  <span className="text-text-primary font-medium">Cart ({totalItems})</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
