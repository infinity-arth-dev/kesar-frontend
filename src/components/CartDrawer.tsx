import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice, formatAmount } from '../utils/format';

interface CartDrawerProps {
  navigate: (path: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ navigate }) => {
  const { isAuthenticated } = useAuth();
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    couponCode,
    discountAmount,
    availableCoupons,
    applyCoupon,
    removeCoupon,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    amountNeededForFreeShipping,
    total,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponLoading(true);
    const res = await applyCoupon(inputCoupon);
    setCouponLoading(false);
    if (!res.success) {
      setCouponError(res.message || 'Invalid coupon code');
    } else {
      setInputCoupon('');
    }
  };

  const progressPercent = Math.min(100, Math.round(((subtotal - discountAmount) / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF6F0] shadow-2xl flex flex-col">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-[#EAD8C0] bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#5C1318]" />
              <h2 className="font-serif font-bold text-lg text-[#5C1318]">Your Shopping Bag</h2>
              <span className="text-xs bg-[#EAD8C0] text-[#5C1318] px-2 py-0.5 rounded-full font-bold">
                {items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="bg-[#5C1318] text-[#FAF6F0] p-4 text-xs space-y-2">
            <div className="flex items-center justify-between font-medium">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                {amountNeededForFreeShipping > 0
                  ? `Add ${formatPrice(amountNeededForFreeShipping)} more for FREE Express Delivery!`
                  : '🎉 You qualify for FREE Shipping across India!'}
              </span>
              <span className="font-bold text-[#D4AF37]">{progressPercent}%</span>
            </div>
            <div className="w-full bg-[#3D1A1F] h-2 rounded-full overflow-hidden">
              <div
                className="bg-linear-to-r from-[#D96B27] to-[#D4AF37] h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items List or Empty State */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EAD8C0]/40 text-[#5C1318] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#5C1318]">Your cart is empty</h3>
                <p className="text-xs text-gray-600 max-w-xs mx-auto">
                  Experience pure, unadulterated Kashmir Mongra Saffron directly from our family farms.
                </p>
                <button
                  onClick={() => {
                    closeCart();
                    navigate('/collections/all');
                  }}
                  className="bg-[#D96B27] hover:bg-[#B84A12] text-white text-xs font-semibold px-6 py-3 rounded-xl transition shadow-sm inline-flex items-center gap-2"
                >
                  Explore Saffron Catalog <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 bg-white p-3.5 rounded-xl border border-[#EAD8C0]/60 shadow-2xs relative"
                >
                  <img
                    src={item.product.images[0]?.url || '/assets/6.webp'}
                    alt={item.product.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 object-cover rounded-lg border border-[#EAD8C0]/50 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <h4 className="font-serif font-bold text-xs text-[#5C1318] truncate pr-6">
                        {item.product.title}
                      </h4>
                      <p className="text-[11px] text-[#D96B27] font-medium mt-0.5">
                        Variant: {item.variant.label}
                      </p>
                      <p className="text-xs font-bold text-gray-900 mt-1">
                        {formatPrice(item.variant.price)}{' '}
                        {item.variant.compareAtPrice && (
                          <span className="text-[10px] text-gray-400 line-through ml-1 font-normal">
                            {formatPrice(item.variant.compareAtPrice)}
                          </span>
                        )}
                      </p>
                    </div>

                    {/* Quantity Selector & Delete */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#EAD8C0] rounded-lg bg-[#FAF6F0] overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-gray-600 hover:bg-[#EAD8C0] transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#5C1318]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-gray-600 hover:bg-[#EAD8C0] transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 transition p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer Summary */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#EAD8C0] bg-white space-y-3.5">
              
              {/* Coupon Code Section */}
              {couponCode ? (
                <div className="flex items-center justify-between bg-[#FAF6F0] p-2.5 rounded-lg border border-[#D4AF37]/50 text-xs">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#D96B27]" />
                    <span className="font-bold text-[#5C1318]">{couponCode}</span>
                    <span className="text-green-700 font-semibold">(-{formatPrice(discountAmount)})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-red-600 font-medium hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value.toUpperCase())}
                      placeholder="Coupon Code (e.g. WELCOME10)"
                      className="border border-[#EAD8C0] text-xs px-3 py-2 rounded-lg flex-1 focus:outline-none focus:border-[#D96B27] bg-[#FAF6F0]"
                    />
                    <button
                      type="submit"
                      disabled={couponLoading}
                      className="bg-[#5C1318] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#3D1A1F] transition"
                    >
                      {couponLoading ? 'Checking...' : 'Apply'}
                    </button>
                  </form>
                  {couponError && <p className="text-[11px] text-red-600 mt-1">{couponError}</p>}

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
                </div>
              )}

              {/* Subtotal & Total Breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-700 font-medium">
                    <span>Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {shippingFee === 0 ? <span className="text-green-700 font-bold">FREE</span> : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#5C1318] pt-2 border-t border-gray-100">
                  <span>Total Payable</span>
                  <span className="text-base text-[#D96B27]">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  closeCart();
                  if (!isAuthenticated) {
                    navigate('/account/login');
                  } else {
                    navigate('/payment');
                  }
                }}
                className="w-full bg-[#D96B27] hover:bg-[#B84A12] text-white font-semibold text-sm py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2"
              >
                {isAuthenticated ? 'Proceed to Checkout' : 'Login / Register to Checkout'} <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>100% Genuine Saffron • Secure Razorpay Payment</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
