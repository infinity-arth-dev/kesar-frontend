import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Lock, CheckCircle, Truck, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { RazorpayModal } from '../components/RazorpayModal';
import { orderService } from '../services/orderService';
import { formatPrice } from '../utils/format';

interface CheckoutPageProps {
  navigate: (path: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ navigate }) => {
  const { items, subtotal, discountAmount, shippingFee, total, couponCode, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  // Address Form State
  const defaultAddr = user?.addresses?.[0];
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || user?.phone || '');
  const [line1, setLine1] = useState(defaultAddr?.line1 || '');
  const [line2, setLine2] = useState(defaultAddr?.line2 || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [state, setState] = useState(defaultAddr?.state || 'Jammu & Kashmir');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '');

  const [razorpayOpen, setRazorpayOpen] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen py-20 px-4 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#5C1318]">No Items in Checkout</h2>
        <p className="text-xs text-gray-600">Please add products to your cart before proceeding to checkout.</p>
        <button
          onClick={() => navigate('/collections/all')}
          className="bg-[#D96B27] text-white font-bold text-xs px-6 py-3 rounded-xl"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  const handleOpenPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name || !email || !line1 || !city || !pincode) {
      setErrorMsg('Please complete all required shipping address fields.');
      return;
    }
    setRazorpayOpen(true);
  };

  const handlePaymentSuccess = async (paymentId: string, paymentMethod: string) => {
    setRazorpayOpen(false);
    setPlacingOrder(true);

    try {
      const orderPayload = {
        userId: user?.id,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        items: items.map((it) => ({
          productId: it.productId,
          variantId: it.variantId,
          title: it.product.title,
          variantLabel: it.variant.label,
          price: it.variant.price,
          quantity: it.quantity,
          imageUrl: it.product.images[0]?.url || '',
        })),
        shippingAddress: {
          line1,
          line2,
          city,
          state,
          pincode,
          country: 'India',
        },
        paymentMethod,
        couponCode,
      };

      const newOrder = await orderService.createOrder(orderPayload);

      if (newOrder) {
        clearCart();
        navigate(`/checkout/success?orderId=${newOrder.id}`);
      } else {
        setErrorMsg('Failed to process order. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Server error while saving order.');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between border-b border-[#EAD8C0] pb-4">
          <h1 className="font-serif text-3xl font-bold text-[#5C1318]">Express Checkout</h1>
          <div className="flex items-center gap-2 text-xs text-green-800 bg-green-50 px-3 py-1.5 rounded-full font-bold">
            <ShieldCheck className="w-4 h-4 text-green-600" /> 256-bit SSL Razorpay Protection
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-50 text-red-700 text-xs rounded-xl font-bold border border-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleOpenPayment} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Address Form Section */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Contact Information */}
            <div className="bg-white p-6 rounded-3xl border border-[#EAD8C0] shadow-2xs space-y-4 text-xs">
              <h3 className="font-serif text-lg font-bold text-[#5C1318]">1. Contact & Customer Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. priya@example.com"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Mobile Phone (For Order Updates) *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-6 rounded-3xl border border-[#EAD8C0] shadow-2xs space-y-4 text-xs">
              <h3 className="font-serif text-lg font-bold text-[#5C1318]">2. Delivery Address in India</h3>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Address Line 1 (Flat, House No., Building) *</label>
                <input
                  type="text"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="e.g. Flat 402, Sunshine Apartments"
                  className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Address Line 2 (Street, Area, Landmark)</label>
                <input
                  type="text"
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  placeholder="e.g. 10th Main Road, Indiranagar"
                  className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Karnataka"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="560038"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Order Summary & Payment Button Sidebar */}
          <div className="bg-white p-6 rounded-3xl border border-[#EAD8C0] shadow-md space-y-6">
            <h3 className="font-serif font-bold text-lg text-[#5C1318] border-b border-[#EAD8C0] pb-3">
              Order Summary
            </h3>

            {/* Item Mini List */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 text-xs">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-3 border-b border-gray-100 pb-2">
                  <img
                    src={it.product.images[0]?.url}
                    alt={it.product.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#5C1318] truncate">{it.product.title}</h4>
                    <p className="text-[10px] text-gray-500">{it.variant.label} × {it.quantity}</p>
                  </div>
                  <span className="font-bold text-gray-900">{formatPrice(it.variant.price * it.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-xs text-gray-600 border-t border-gray-100 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>Coupon ({couponCode})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold">
                  {shippingFee === 0 ? <span className="text-green-700">FREE</span> : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#5C1318] pt-3 border-t border-gray-200">
                <span>Total Amount</span>
                <span className="text-xl text-[#D96B27]">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={placingOrder}
              className="w-full bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-sm py-4 rounded-xl transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Lock className="w-4 h-4 text-[#D4AF37]" /> Pay {formatPrice(total)} via Razorpay
            </button>

            <p className="text-[10px] text-gray-400 text-center">
              By clicking "Pay via Razorpay", you agree to Maa Kesar's terms of service and shipping policies.
            </p>
          </div>

        </form>

        {/* Razorpay Modal Component */}
        <RazorpayModal
          isOpen={razorpayOpen}
          amount={total}
          customerName={name}
          customerEmail={email}
          customerPhone={phone}
          onSuccess={handlePaymentSuccess}
          onClose={() => setRazorpayOpen(false)}
        />

      </div>
    </div>
  );
};
