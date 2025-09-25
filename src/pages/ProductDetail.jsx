import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, fetchProducts, toggleWishlist } from '../store/slices/productsSlice';
import { addToCart } from '../store/slices/cartSlice';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { toast } from '../hooks/use-toast';
import { 
  HeartIcon,
  ShoppingCartIcon,
  StarIcon,
  MinusIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const dispatch = useDispatch();
  const { currentProduct, products, wishlist, loading } = useSelector(state => state.products);

  const isWishlisted = currentProduct ? wishlist.includes(currentProduct.id) : false;

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(Number(id)));
      dispatch(fetchProducts({ limit: 8 }));
    }
  }, [id, dispatch]);

    useEffect(() =>{
      window.scrollTo(0, 0);
    },[id, dispatch])

  if (loading || !currentProduct) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const discountedPrice = currentProduct.price * (1 - currentProduct.discountPercentage / 100);
  const similarProducts = products.filter(p => 
    p.category === currentProduct.category && p.id !== currentProduct.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        id: currentProduct.id,
        title: currentProduct.title,
        price: currentProduct.price,
        thumbnail: currentProduct.thumbnail,
        discountPercentage: currentProduct.discountPercentage,
      }));
    }

    toast({
      title: "Added to Cart!",
      description: `${quantity} x ${currentProduct.title} added to your cart.`,
    });
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(currentProduct.id));
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist!",
      description: isWishlisted 
        ? `${currentProduct.title} removed from wishlist.`
        : `${currentProduct.title} added to wishlist.`,
    });
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            className={`h-5 w-5 ${
              star <= rating
                ? 'text-brand-accent fill-current'
                : 'text-border-medium'
            }`}
          />
        ))}
        <span className="ml-3 text-lg text-text-muted font-medium">
          ({rating.toFixed(1)}) • {currentProduct.reviews?.length || 0} reviews
        </span>
      </div>
    );
  };

  const nextImage = () => {
    setSelectedImage((prev) => 
      prev === currentProduct.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImage((prev) => 
      prev === 0 ? currentProduct.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <nav className="mb-12 text-lg text-text-muted">
          <Link to="/" className="hover:text-brand-accent transition-colors duration-300">Home</Link>
          {' / '}
          <Link to="/products" className="hover:text-brand-accent transition-colors duration-300">Products</Link>
          {' / '}
          <Link to={`/products?category=${currentProduct.category}`} className="hover:text-brand-accent transition-colors duration-300">
            {currentProduct.category}
          </Link>
          {' / '}
          <span className="text-text-primary font-medium">{currentProduct.title}</span>
        </nav>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 mb-32">
          {/* Product Images */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative bg-surface-secondary rounded-3xl overflow-hidden shadow-luxury-soft">
              <img
                src={currentProduct.images[selectedImage] || currentProduct.thumbnail}
                alt={currentProduct.title}
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              
              {/* Image Navigation */}
              {currentProduct.images.length > 1 && (
                <>
                  <button
                    className="absolute left-6 top-1/2 transform -translate-y-1/2 p-3 bg-luxury-white/90 hover:bg-luxury-white rounded-2xl shadow-luxury-soft backdrop-blur-sm transition-all duration-300 hover:scale-110"
                    onClick={prevImage}
                  >
                    <ChevronLeftIcon className="h-6 w-6 text-text-primary" />
                  </button>
                  <button
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 p-3 bg-luxury-white/90 hover:bg-luxury-white rounded-2xl shadow-luxury-soft backdrop-blur-sm transition-all duration-300 hover:scale-110"
                    onClick={nextImage}
                  >
                    <ChevronRightIcon className="h-6 w-6 text-text-primary" />
                  </button>
                </>
              )}

              {/* Discount Badge */}
              {currentProduct.discountPercentage > 0 && (
                <div className="absolute top-6 left-6 bg-brand-rose text-luxury-white px-4 py-3 rounded-2xl text-lg font-bold shadow-luxury-soft">
                  {Math.round(currentProduct.discountPercentage)}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {currentProduct.images.length > 1 && (
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {currentProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-3 transition-all duration-300 ${
                      selectedImage === index 
                        ? 'border-brand-accent shadow-luxury-gold' 
                        : 'border-transparent hover:border-border-medium'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${currentProduct.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 text-lg text-text-muted">
                <span className="uppercase tracking-widest font-semibold">{currentProduct.category}</span>
                <span>•</span>
                <span className="font-medium">{currentProduct.brand}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary leading-tight">
                {currentProduct.title}
              </h1>
              
              {/* Rating */}
              <div className="py-2">
                {renderStars(currentProduct.rating)}
              </div>
              
              {/* Price */}
              <div className="flex items-center space-x-6">
                <span className="text-4xl font-bold text-success">
                  ${discountedPrice.toFixed(2)}
                </span>
                {currentProduct.discountPercentage > 0 && (
                  <>
                    <span className="text-2xl text-text-muted line-through">
                      ${currentProduct.price.toFixed(2)}
                    </span>
                    <div className="bg-brand-rose text-luxury-white px-3 py-2 rounded-xl text-sm font-bold">
                      Save ${(currentProduct.price - discountedPrice).toFixed(2)}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="font-bold text-2xl text-text-primary">Description</h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                {currentProduct.description}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-1 md:space-x-6">
              <span className="text-lg font-semibold text-text-primary">Quantity:</span>
              <div className="flex items-center bg-surface-primary border-2 border-border-light rounded-2xl overflow-hidden">
                <button
                  className="p-4 hover:bg-surface-secondary transition-colors duration-300 disabled:opacity-50"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <MinusIcon className="h-5 w-5" />
                </button>
                <span className="px-6 py-4 min-w-[4rem] text-center font-bold text-lg">
                  {quantity}
                </span>
                <button
                  className="p-4 hover:bg-surface-secondary transition-colors duration-300 disabled:opacity-50"
                  onClick={() => setQuantity(Math.min(currentProduct.stock, quantity + 1))}
                  disabled={quantity >= currentProduct.stock}
                >
                  <PlusIcon className="h-5 w-5" />
                </button>
              </div>
              
              <div className="text-lg">
                {currentProduct.stock > 0 ? (
                  <span className="text-success font-semibold">
                    {currentProduct.stock > 10 
                      ? 'In Stock' 
                      : `Only ${currentProduct.stock} left in stock`
                    }
                  </span>
                ) : (
                  <span className="text-error font-semibold">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6">
              <button
                onClick={handleAddToCart}
                disabled={currentProduct.stock === 0}
                className="flex-1 flex items-center justify-center space-x-3 bg-brand-accent hover:bg-brand-accent/90 disabled:bg-luxury-gray disabled:cursor-not-allowed text-luxury-black font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 hover:scale-105 shadow-luxury-gold"
              >
                <ShoppingCartIcon className="h-6 w-6" />
                <span>Add to Cart</span>
              </button>
              
              <button
                onClick={handleToggleWishlist}
                className="flex items-center justify-center space-x-3 border-2 border-border-light hover:border-brand-accent text-text-primary hover:text-brand-accent font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 hover:scale-105"
              >
                {isWishlisted ? (
                  <HeartSolidIcon className="h-6 w-6 text-brand-rose" />
                ) : (
                  <HeartIcon className="h-6 w-6" />
                )}
                <span>{isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Product Details */}
            <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft space-y-6">
              <h3 className="font-bold text-2xl text-text-primary">Product Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
                <div className="flex justify-between">
                  <span className="text-text-secondary">SKU:</span>
                  <span className="font-medium text-text-primary">{currentProduct.sku}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Weight:</span>
                  <span className="font-medium text-text-primary">{currentProduct.weight}kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Warranty:</span>
                  <span className="font-medium text-text-primary">{currentProduct.warrantyInformation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Shipping:</span>
                  <span className="font-medium text-text-primary">{currentProduct.shippingInformation}</span>
                </div>
                <div className="flex justify-between md:col-span-2">
                  <span className="text-text-secondary">Return Policy:</span>
                  <span className="font-medium text-text-primary">{currentProduct.returnPolicy}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <section className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-text-primary">
                Similar Products
              </h2>
              <p className="text-xl text-text-secondary">
                You might also like these carefully selected items
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {similarProducts.map((product, index) => (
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
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;