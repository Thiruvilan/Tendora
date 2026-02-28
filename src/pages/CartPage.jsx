
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Trash, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import CheckoutForm from '../components/CheckoutForm';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
  const navigate = useNavigate();
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    
    setShowCheckoutForm(true);
  };

  // Helper to calculate price with discount
  const getDiscountedPrice = (product) => {
    return product.discount 
      ? Math.round(product.price * (1 - product.discount / 100)) 
      : product.price;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <div className="flex justify-center mb-4">
            <ShoppingBag className="h-16 w-16 text-gray-300" />
          </div>
          <h2 className="text-xl font-medium text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
          </Link>
        </div>
      ) : showCheckoutForm ? (
        <CheckoutForm onClose={() => setShowCheckoutForm(false)} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="divide-y divide-gray-200">
                {cart.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row p-4 sm:items-center">
                    <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-4">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="h-24 w-24 object-cover rounded-md" 
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg font-medium text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                      <div className="flex items-center">
                        {item.discount > 0 ? (
                          <>
                            <span className="font-medium text-gray-900">
                              ₹{getDiscountedPrice(item)}
                            </span>
                            <span className="ml-2 text-sm text-gray-500 line-through">
                              ₹{item.price}
                            </span>
                          </>
                        ) : (
                          <span className="font-medium text-gray-900">₹{item.price}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 sm:mt-0">
                      <div className="flex border border-gray-300 rounded mr-4">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 bg-gray-100 text-gray-600"
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="px-3 py-1 border-x border-gray-300">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 bg-gray-100 text-gray-600"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹{getCartTotal()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">₹{getCartTotal() > 1000 ? 0 : 100}</span>
                </div>
                <div className="border-t border-gray-200 my-2"></div>
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>₹{getCartTotal() + (getCartTotal() > 1000 ? 0 : 100)}</span>
                </div>
              </div>
              
              <Button 
                onClick={handleCheckout}
                className="w-full"
              >
                Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              
              <div className="mt-4">
                <Link to="/" className="text-blue-600 text-sm hover:underline">
                  <ArrowLeft className="inline h-3 w-3 mr-1" /> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
