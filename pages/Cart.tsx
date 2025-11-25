import React, { useState } from 'react';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity, placeOrder, coupons } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    card: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  const applyCoupon = () => {
    const coupon = coupons.find(c => c.code === couponCode.toUpperCase());
    if (coupon) {
      setDiscount(coupon.discountPercent);
      alert(`Coupon applied! ${coupon.discountPercent}% off.`);
    } else {
      alert('Invalid coupon code');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    placeOrder(shippingDetails);
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="max-w-3xl mx-auto py-24 px-4 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ArrowRight className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-8">Thank you for your purchase. We'll send you an email confirmation shortly.</p>
        <Link to="/" className="bg-primary text-white px-8 py-3 rounded-sm hover:bg-gray-800">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <Link to="/shop" className="text-primary underline">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-bold mb-12">{step === 'cart' ? 'Shopping Cart' : 'Checkout'}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {step === 'cart' ? (
            <div className="space-y-8">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 py-6 border-b border-gray-100">
                  <div className="w-24 h-32 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-base font-medium text-gray-900">{item.name}</h3>
                        <p className="text-base font-medium text-gray-900">${item.price.toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.category} | Size: {item.selectedSize}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-gray-200 rounded-md">
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.selectedSize, item.quantity - 1)}
                          className="p-2 hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          className="p-2 hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedSize)}
                        className="text-sm text-red-500 hover:text-red-700 flex items-center"
                      >
                        <Trash2 className="w-4 h-4 mr-1" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
              <h3 className="text-lg font-bold mb-4">Shipping Information</h3>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full border p-2 rounded-md" value={shippingDetails.fullName} onChange={e => setShippingDetails({...shippingDetails, fullName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input required type="text" className="w-full border p-2 rounded-md" value={shippingDetails.address} onChange={e => setShippingDetails({...shippingDetails, address: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input required type="text" className="w-full border p-2 rounded-md" value={shippingDetails.city} onChange={e => setShippingDetails({...shippingDetails, city: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ZIP / Postal</label>
                    <input required type="text" className="w-full border p-2 rounded-md" value={shippingDetails.zip} onChange={e => setShippingDetails({...shippingDetails, zip: e.target.value})} />
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold mb-4 mt-8">Payment (Mock)</h3>
              <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
                <p className="text-sm text-gray-500 mb-2">For this demo, no real payment processing occurs.</p>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border p-2 rounded-md" />
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="bg-gray-50 rounded-lg p-6 lg:p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({discount}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {step === 'cart' && (
              <div className="mt-8">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 border rounded-md px-3 py-2 text-sm"
                  />
                  <button onClick={applyCoupon} className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800">
                    Apply
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8">
              {step === 'cart' ? (
                 <button 
                  onClick={() => setStep('checkout')}
                  className="w-full bg-primary text-white py-4 rounded-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <div className="space-y-3">
                   <button 
                    form="checkout-form"
                    type="submit"
                    className="w-full bg-primary text-white py-4 rounded-sm font-medium hover:bg-gray-800 transition-colors"
                  >
                    Confirm Order
                  </button>
                  <button 
                    onClick={() => setStep('cart')}
                    className="w-full bg-transparent text-gray-600 py-2 font-medium hover:text-primary transition-colors"
                  >
                    Back to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;