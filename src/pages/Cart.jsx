import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  updateQuantity, 
  removeFromCart, 
  clearCart, 
  applyPromoCode, 
  removePromoCode 
} from '../store/slices/cartSlice';
import { toast } from '../hooks/use-toast';
import {
  ShoppingCartIcon,
  TrashIcon,
  MinusIcon,
  PlusIcon,
  TagIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const Cart = () => {
  const [promoCodeInput, setPromoCodeInput] = useState('');

  const dispatch = useDispatch();
  const { items, total, totalItems, promoCode, promoDiscount } = useSelector(state => state.cart);

  const shipping = 9.99;
  const tax = total * 0.08; // 8% tax
  const discountAmount = (total * promoDiscount) / 100;
  const finalTotal = total - discountAmount + (total > 50 ? 0 : shipping) + tax;

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity === 0) {
      dispatch(removeFromCart(id));
      toast({
        title: "Item Removed",
        description: "Item has been removed from your cart.",
      });
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id, title) => {
    dispatch(removeFromCart(id));
    toast({
      title: "Item Removed",
      description: `${title} has been removed from your cart.`,
    });
  };

  const handleApplyPromoCode = () => {
    if (promoCodeInput.trim()) {
      dispatch(applyPromoCode(promoCodeInput.trim()));

      const validCodes = ['save10', 'welcome20', 'first15'];
      if (validCodes.includes(promoCodeInput.toLowerCase())) {
        toast({
          title: "Promo Code Applied!",
          description: `You saved ${promoCodeInput.toLowerCase() === 'save10' ? '10' : promoCodeInput.toLowerCase() === 'welcome20' ? '20' : '15'}% on your order.`,
        });
        setPromoCodeInput('');
      } else {
        toast({
          title: "Invalid Promo Code",
          description: "Please check your promo code and try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleCheckout = () => {
    toast({
      title: "Order Placed Successfully!",
      description: "Thank you for your order. You'll receive a confirmation email shortly.",
    });
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-lg mx-auto text-center px-6 space-y-8">
          <ShoppingCartIcon className="h-32 w-32 text-text-muted mx-auto" />
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-text-primary">
              Your cart is empty
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed">
              Discover our curated collection of luxury products and start building your perfect selection.
            </p>
          </div>
          <Link to="/products">
            <button className="px-10 py-4 bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold text-lg rounded-2xl shadow-luxury-gold transition-all duration-300 hover:scale-105">
              Start Shopping
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary">
            Shopping Cart
          </h1>
          <p className="text-xl text-text-secondary">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="xl:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft">
                <div className="flex items-center space-x-6">
                  {/* Product Image */}
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-32 h-32 object-cover rounded-2xl hover:opacity-80 transition-opacity duration-300 shadow-luxury-soft"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0 space-y-4">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-bold text-xl text-text-primary hover:text-brand-accent transition-colors duration-300 line-clamp-2">
                        {item.title}
                      </h3>
                    </Link>

                    <div className="flex items-center space-x-4">
                      <span className="font-bold text-2xl text-success">
                        ${(item.price * (1 - item.discountPercentage / 100)).toFixed(2)}
                      </span>
                      {item.discountPercentage > 0 && (
                        <span className="text-lg text-text-muted line-through">
                          ${item.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-surface-secondary border border-border-light rounded-2xl overflow-hidden">
                        <button
                          className="p-3 hover:bg-luxury-gray transition-colors duration-300"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          <MinusIcon className="h-4 w-4" />
                        </button>
                        <span className="px-6 py-3 min-w-[3rem] text-center font-bold">
                          {item.quantity}
                        </span>
                        <button
                          className="p-3 hover:bg-luxury-gray transition-colors duration-300"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          <PlusIcon className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center space-x-6">
                        <span className="font-bold text-2xl text-text-primary">
                          ${item.total.toFixed(2)}
                        </span>
                        <button
                          className="p-3 rounded-xl hover:bg-surface-secondary text-error hover:text-error transition-colors duration-300"
                          onClick={() => handleRemoveItem(item.id, item.title)}
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8">
              <button
                onClick={() => dispatch(clearCart())}
                className="px-8 py-4 border-2 border-error text-error hover:bg-error hover:text-luxury-white font-bold text-lg rounded-2xl transition-all duration-300"
              >
                Clear Cart
              </button>
              <Link to="/products">
                <button className="px-8 py-4 border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-luxury-black font-bold text-lg rounded-2xl transition-all duration-300">
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-8">
            {/* Promo Code */}
            <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft space-y-6">
              <div className="flex items-center space-x-3">
                <TagIcon className="h-6 w-6 text-brand-accent" />
                <h3 className="font-bold text-2xl text-text-primary">Promo Code</h3>
              </div>

              {promoCode ? (
                <div className="flex items-center justify-between p-4 bg-surface-secondary rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-text-primary">{promoCode}</span>
                    <button
                      onClick={() => {
                        dispatch(removePromoCode());
                        toast({
                          title: "Promo Code Removed",
                          description: "Promo code has been removed from your order.",
                        });
                      }}
                      className="text-text-muted hover:text-text-primary transition-colors duration-300"
                    >
                      <XMarkIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-success font-bold text-lg">
                    -{promoDiscount}% off
                  </span>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex space-x-3">
                    <input
                      placeholder="Enter promo code"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleApplyPromoCode()}
                      className="flex-1 px-4 py-3 bg-surface-secondary border border-border-light rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                    />
                    <button
                      onClick={handleApplyPromoCode}
                      className="px-6 py-3 border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-luxury-black font-semibold rounded-xl transition-colors duration-300"
                    >
                      Apply
                    </button>
                  </div>
                  <p className="text-sm text-text-muted">
                    Try: <span className="font-semibold">SAVE10</span>, <span className="font-semibold">WELCOME20</span>, or <span className="font-semibold">FIRST15</span>
                  </p>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-surface-primary rounded-3xl p-8 shadow-luxury-soft space-y-6">
              <h3 className="font-bold text-2xl text-text-primary">Order Summary</h3>
              <div className="space-y-4 text-lg">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-text-primary">${total.toFixed(2)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Promo Discount ({promoDiscount}%)</span>
                    <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-text-secondary">Shipping</span>
                  <span className="font-semibold">
                    {total > 50 ? (
                      <>
                        <span className="line-through text-text-muted mr-2">
                          ${shipping.toFixed(2)}
                        </span>
                        <span className="text-success">FREE</span>
                      </>
                    ) : (
                      <span className="text-text-primary">${shipping.toFixed(2)}</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Tax</span>
                  <span className="font-semibold text-text-primary">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border-light pt-4">
                  <div className="flex justify-between font-bold text-2xl">
                    <span className="text-text-primary">Total</span>
                    <span className="text-text-primary">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
                {total < 50 && (
                  <p className="text-sm text-text-muted text-center p-3 bg-surface-secondary rounded-xl">
                    Add ${(50 - total).toFixed(2)} more for free shipping!
                  </p>
                )}
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold py-6 text-xl rounded-2xl shadow-luxury-gold transition-all duration-300 hover:scale-105"
            >
              Complete Order
            </button>
          </div>
        </div>

        {/* Mobile Sticky Checkout (visible on mobile) */}
        <div className="xl:hidden fixed bottom-0 left-0 right-0 bg-surface-primary border-t border-border-light p-6 z-40 shadow-luxury-strong">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="font-bold text-2xl text-text-primary">${finalTotal.toFixed(2)}</span>
              <p className="text-text-muted">{totalItems} items</p>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-brand-accent hover:bg-brand-accent/90 text-luxury-black font-bold py-4 text-lg rounded-2xl transition-colors duration-300"
          >
            Complete Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;