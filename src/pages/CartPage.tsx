import React, { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/format';

interface CartPageProps {
  navigate: (path: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ navigate }) => {
  const { isAuthenticated } = useAuth();
  const {
    items,
    updateQuantity,
    removeFromCart,
    couponCode,
    discountAmount,
    availableCoupons,
    applyCoupon,
    removeCoupon,
    subtotal,
    shippingFee,
    total,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const res = await applyCoupon(inputCoupon);
    if (!res.success) setCouponError(res.message || 'Invalid coupon');
    else setInputCoupon('');
  };

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#EAD8C0]/40 text-[#5C1318] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Your Cart is Currently Empty</h2>
        <p className="text-xs text-gray-600 max-w-sm mx-auto">
          Add 100% Grade 1 Pampore Saffron jars or handcrafted gift boxes to get started.
        </p>
        <button
          onClick={() => navigate('/collections/all')}
          className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-xs px-8 py-3.5 rounded-xl transition shadow-md inline-flex items-center gap-2"
        >
          Explore Catalog <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <h1 className="font-serif text-3xl font-bold text-[#5C1318] border-b border-[#EAD8C0] pb-4">
          Shopping Cart Summary
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAD8C0] flex items-center gap-4 shadow-2xs"
              >
                <img
                  src={item.product.images[0]?.url}
                  alt={item.product.title}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-gray-100 shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-serif font-bold text-xs sm:text-sm text-[#5C1318] truncate">
                    {item.product.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#D96B27]">Variant: {item.variant.label}</p>
                  <p className="text-xs font-bold text-gray-900">{formatPrice(item.variant.price)} per pack</p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-[#EAD8C0] rounded-lg bg-[#FAF6F0]">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2.5 py-1 text-gray-600 hover:bg-[#EAD8C0]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#5C1318]">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2.5 py-1 text-gray-600 hover:bg-[#EAD8C0]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-red-600 hover:underline flex items-center gap-1 font-medium"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-bold text-sm text-[#5C1318]">
                    {formatPrice(item.variant.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Order Summary Sidebar */}
          <div className="bg-white p-6 rounded-3xl border border-[#EAD8C0] shadow-md space-y-5">
            <h3 className="font-serif font-bold text-lg text-[#5C1318] border-b border-[#EAD8C0] pb-3">
              Order Total
            </h3>

            {/* Coupon Code Input */}
            {couponCode ? (
              <div className="bg-[#FAF6F0] p-3 rounded-xl border border-[#D4AF37]/50 flex items-center justify-between text-xs">
                <span className="font-bold text-[#5C1318]">Coupon {couponCode} (-{formatPrice(discountAmount)})</span>
                <button onClick={removeCoupon} className="text-red-600 font-bold hover:underline">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleCoupon} className="space-y-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value.toUpperCase())}
                    placeholder="Coupon Code"
                    className="border border-[#EAD8C0] text-xs px-3 py-2 rounded-xl flex-1 min-w-0 bg-[#FAF6F0] focus:outline-none focus:border-[#D96B27]"
                  />
                  <button
                    type="submit"
                    className="bg-[#5C1318] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#3D1A1F] shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[11px] text-red-600">{couponError}</p>}

                {/* Clickable Available Coupons list */}
                {availableCoupons.length > 0 && (
                  <div className="pt-2 space-y-1">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Available Promo Codes:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {availableCoupons.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setInputCoupon(c.code);
                            applyCoupon(c.code);
                          }}
                          className="text-[10px] font-bold bg-[#FAF6F0] text-[#5C1318] border border-[#EAD8C0] px-2.5 py-1 rounded-lg hover:bg-[#5C1318] hover:text-white transition flex items-center gap-1 cursor-pointer"
                        >
                          <Tag className="w-3 h-3 text-[#D96B27]" />
                          <span>{c.code}</span>
                          <span className="text-green-700 font-semibold">({c.type === 'PERCENT' ? `${c.value}% OFF` : `${formatPrice(c.value)} OFF`})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            )}

            <div className="space-y-2 text-xs text-gray-600 pt-2 border-t border-gray-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>Coupon Savings</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold">
                  {shippingFee === 0 ? <span className="text-green-700">FREE</span> : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#5C1318] pt-3 border-t border-gray-200">
                <span>Grand Total</span>
                <span className="text-lg text-[#D96B27]">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate('/account/login');
                } else {
                  navigate('/payment');
                }
              }}
              className="w-full bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-sm py-4 rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              {isAuthenticated ? 'Proceed to Checkout' : 'Login / Register to Checkout'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
