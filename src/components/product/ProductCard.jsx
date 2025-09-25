import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlist } from '../../store/slices/productsSlice';
import { addToCart } from '../../store/slices/cartSlice';
import {
  HeartIcon,
  ShoppingCartIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const ProductCard = ({ product, className = '' }) => {
  const dispatch = useDispatch();
  const { wishlist } = useSelector((state) => state.products);

  const isWishlisted = wishlist.includes(product.id);
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        discountPercentage: product.discountPercentage,
      })
    );
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product.id));
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'text-brand-accent fill-current' : 'text-border-medium'
            }`}
          />
        ))}
        <span className="ml-2 text-sm text-text-muted font-medium">
          ({rating.toFixed(1)})
        </span>
      </div>
    );
  };

  return (
    <div
      className={`group relative bg-surface-primary rounded-3xl shadow-luxury-soft hover:shadow-luxury-medium transition-all duration-500 hover:-translate-y-2 overflow-hidden ${className}`}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden rounded-t-3xl">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-64 sm:h-72 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
            }}
          />

          {product.discountPercentage > 0 && (
            <div className="absolute top-4 left-4 bg-brand-rose text-luxury-white px-3 py-2 rounded-2xl text-sm font-bold shadow-luxury-soft">
              {Math.round(product.discountPercentage)}% OFF
            </div>
          )}

          <button
            className="absolute top-4 right-4 p-3 bg-luxury-white/90 hover:bg-luxury-white rounded-2xl shadow-luxury-soft backdrop-blur-sm transition-all duration-300 hover:scale-110"
            onClick={handleToggleWishlist}
          >
            {isWishlisted ? (
              <HeartSolidIcon className="h-5 w-5 text-brand-rose" />
            ) : (
              <HeartIcon className="h-5 w-5 text-text-secondary" />
            )}
          </button>

          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
            <button
              onClick={handleAddToCart}
              className="w-full bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-semibold py-3 px-6 rounded-2xl shadow-luxury-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <ShoppingCartIcon className="h-5 w-5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </Link>

      <div className="p-6 space-y-4">
        <Link to={`/product/${product.id}`}>
          <p className="text-xs text-text-muted uppercase tracking-widest font-semibold mb-2">
            {product.category}
          </p>

          <h3 className="font-bold text-lg text-text-primary mb-3 line-clamp-2 group-hover:text-brand-accent transition-colors duration-300">
            {product.title}
          </h3>

          <div className="mb-4">{renderStars(product.rating)}</div>

          <div className="flex items-center space-x-3 mb-4">
            <span className="font-bold text-xl text-success">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-lg text-text-muted line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            {product.stock > 0 ? (
              <span className="text-sm text-success font-medium">
                {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left`}
              </span>
            ) : (
              <span className="text-sm text-error font-medium">Out of Stock</span>
            )}

            {product.discountPercentage > 0 && (
              <span className="text-xs bg-luxury-cream text-text-secondary px-2 py-1 rounded-lg font-medium">
                Save ${(product.price - discountedPrice).toFixed(2)}
              </span>
            )}
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;