import React, { useState, useEffect } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle, Truck, MapPin, QrCode, Smartphone, Loader2, Plus, AlertCircle, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { Address } from '../types';
import { formatPrice } from '../utils/format';
import toast from 'react-hot-toast';

interface PaymentPageProps {
  navigate: (path: string) => void;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({ navigate }) => {
  const { items, subtotal, discountAmount, shippingFee, total, clearCart, couponCode, availableCoupons, applyCoupon, removeCoupon } = useCart();
  const { user, isAuthenticated, updateUserAddress } = useAuth();

  // Address selection state
  const savedAddresses = user?.addresses || [];
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(
    savedAddresses.length > 0 ? savedAddresses[0] : null
  );

  // Address form modal for missing address
  const [showAddrForm, setShowAddrForm] = useState(savedAddresses.length === 0);
  const [addrName, setAddrName] = useState(user?.name || '');
  const [addrPhone, setAddrPhone] = useState(user?.phone || '');
  const [addrLine1, setAddrLine1] = useState('');
  const [addrLine2, setAddrLine2] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPincode, setAddrPincode] = useState('');

  // Payment method & state
  const [upiId, setUpiId] = useState('vineet@okicici');
  const [isProcessing, setIsProcessing] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/account/login');
    }
  }, [isAuthenticated, navigate]);

  // Keep selected address in sync if user saved new address
  useEffect(() => {
    if (!selectedAddress && user?.addresses && user.addresses.length > 0) {
      setSelectedAddress(user.addresses[0]);
      setShowAddrForm(false);
    }
  }, [user, selectedAddress]);

  // 10-Second Payment Timer Countdown Effect
  useEffect(() => {
    let interval: any = null;
    if (isProcessing && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (isProcessing && countdown === 0) {
      // Complete payment after 10s countdown
      completeOrderPlacement();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isProcessing, countdown]);

  const handleSaveInlineAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrName || !addrLine1 || !addrCity || !addrState || !addrPincode) {
      setErrorMsg('Please fill all required address fields marked with *');
      return;
    }
    setErrorMsg('');

    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      userId: user?.id || '',
      name: addrName,
      line1: addrLine1,
      line2: addrLine2,
      city: addrCity,
      state: addrState,
      pincode: addrPincode,
      phone: addrPhone,
      country: 'India',
    };

    await updateUserAddress(newAddr);
    setSelectedAddress(newAddr);
    setShowAddrForm(false);
    toast.success("Address saved successfully");
  };

  const handleStartUpiPayment = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    if (!selectedAddress) {
      setErrorMsg('Please add or select a delivery address before paying.');
      setShowAddrForm(true);
      return;
    }

    if (!upiId || !upiId.includes('@')) {
      setErrorMsg('Please enter a valid UPI ID (e.g. name@upi or mobile@paytm)');
      return;
    }

    setIsProcessing(true);
    setCountdown(10);
    setStatusMessage('Initiating UPI Payment simulation... Verifying with bank.');
  };

  const completeOrderPlacement = async () => {
    setStatusMessage('UPI Payment Verified! Creating your order...');
    try {
      const orderPayload = {
        userId: user?.id,
        customerName: selectedAddress?.name || user?.name || 'Customer',
        customerEmail: user?.email || '',
        customerPhone: selectedAddress?.phone || user?.phone || '+91 98765 43210',
        items: items.map((it) => ({
          productId: it.productId,
          variantId: it.variantId,
          title: it.product?.title || 'Saffron Product',
          variantLabel: it.variant?.label || '1g',
          price: it.variant?.price || 0,
          quantity: it.quantity,
          imageUrl: it.product?.images?.[0]?.url || '/assets/6.webp',
        })),
        subtotal,
        shippingFee,
        discount: discountAmount,
        total,
        paymentMethod: `UPI (${upiId})`,
        paymentId: `pay_UPI_${Math.floor(10000000 + Math.random() * 90000000)}`,
        shippingAddress: selectedAddress,
      };

      const newOrder = await orderService.createOrder(orderPayload);

      if (newOrder) {
        toast.success("Order placed successfully!");
        clearCart();
        navigate('/account?tab=orders');
      } else {
        toast.error("Failed to save order in backend");
        setIsProcessing(false);
        setErrorMsg('Failed to process payment order. Please try again.');
      }
    } catch (err: any) {
      toast.error("Failed to process payment. Please try again.");
      setIsProcessing(false);
      setErrorMsg('Failed to process payment order. Please try again.');
    }
  };

  if (items.length === 0 && !isProcessing) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen py-20 px-4 text-center space-y-4 flex flex-col items-center justify-center">
        <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Your Cart is Empty</h2>
        <p className="text-xs text-gray-600 max-w-sm">Please add Grade-1 Mongra Saffron to your cart before checking out.</p>
        <button
          onClick={() => navigate('/collections/all')}
          className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition"
        >
          Explore Products Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-8 sm:py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#D96B27] bg-[#D96B27]/10 px-3 py-1 rounded-full border border-[#D96B27]/20">
            Secure Checkout Gateway
          </span>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-[#5C1318]">Demo UPI Payment Gateway</h1>
          <p className="text-[10px] sm:text-xs text-gray-600 px-4">Scan QR Code or Enter UPI ID to complete your order</p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 sm:p-4 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Main Column: Address & Payment */}
          <div className="lg:col-span-2 space-y-5 sm:space-y-6">
            
            {/* Step 1: Delivery Address Section */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 pb-3 gap-2">
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#5C1318] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#D96B27]" /> 1. Delivery Shipping Address
                </h3>
                {savedAddresses.length > 0 && !showAddrForm && (
                  <button
                    onClick={() => setShowAddrForm(true)}
                    className="text-[10px] sm:text-xs font-bold text-[#D96B27] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add New Address
                  </button>
                )}
              </div>

              {/* Address Form if no saved address or adding new */}
              {showAddrForm ? (
                <form onSubmit={handleSaveInlineAddress} className="space-y-3 text-xs bg-[#FAF6F0] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#EAD8C0]">
                  <h4 className="font-bold text-[#5C1318]">Enter Delivery Address</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1 text-[10px] sm:text-xs">Recipient Name *</label>
                      <input
                        type="text"
                        required
                        value={addrName}
                        onChange={(e) => setAddrName(e.target.value)}
                        placeholder="e.g. Vineet Pingale"
                        className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1 text-[10px] sm:text-xs">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={addrPhone}
                        onChange={(e) => setAddrPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[10px] sm:text-xs">Street Address Line 1 *</label>
                    <input
                      type="text"
                      required
                      value={addrLine1}
                      onChange={(e) => setAddrLine1(e.target.value)}
                      placeholder="House/Flat No., Building Name, Street"
                      className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[10px] sm:text-xs">Address Line 2 (Optional)</label>
                    <input
                      type="text"
                      value={addrLine2}
                      onChange={(e) => setAddrLine2(e.target.value)}
                      placeholder="Landmark, Area, Sector"
                      className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold mb-1 text-[10px] sm:text-xs">City *</label>
                      <input
                        type="text"
                        required
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        placeholder="e.g. Mumbai"
                        className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1 text-[10px] sm:text-xs">State *</label>
                      <input
                        type="text"
                        required
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        placeholder="e.g. Maharashtra"
                        className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1 text-[10px] sm:text-xs">Pincode *</label>
                      <input
                        type="text"
                        required
                        value={addrPincode}
                        onChange={(e) => setAddrPincode(e.target.value)}
                        placeholder="e.g. 400001"
                        className="w-full border p-2.5 rounded-xl bg-white text-[10px] sm:text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                    {savedAddresses.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAddrForm(false)}
                        className="px-4 py-2 font-bold text-gray-600 text-[10px] sm:text-xs"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      className="bg-[#5C1318] text-white font-bold px-5 py-2 rounded-xl shadow-xs text-[10px] sm:text-xs"
                    >
                      Save & Use This Address
                    </button>
                  </div>
                </form>
              ) : (
                /* Saved Address Selection Cards */
                <div className="space-y-3 text-xs">
                  {savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border transition cursor-pointer flex flex-col sm:flex-row items-start justify-between gap-3 ${
                        selectedAddress?.id === addr.id
                          ? 'border-[#5C1318] bg-[#5C1318]/5 ring-2 ring-[#5C1318]/20'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="space-y-1 w-full">
                        <div className="font-bold text-[#5C1318] flex flex-wrap items-center gap-2 text-[10px] sm:text-xs">
                          <span>{addr.name}</span>
                          {selectedAddress?.id === addr.id && (
                            <span className="bg-[#5C1318] text-white text-[8px] sm:text-[10px] px-2 py-0.5 rounded-full font-bold">
                              Selected for Delivery
                            </span>
                          )}
                        </div>
                        <p className="text-gray-700 text-[10px] sm:text-xs">{addr.line1} {addr.line2}</p>
                        <p className="text-gray-700 text-[10px] sm:text-xs">{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p className="text-gray-500 text-[9px] sm:text-[11px]">Phone: {addr.phone || user?.phone || 'Not provided'}</p>
                      </div>
                      <input
                        type="radio"
                        name="selectedAddr"
                        checked={selectedAddress?.id === addr.id}
                        onChange={() => setSelectedAddress(addr)}
                        className="mt-1 accent-[#5C1318] shrink-0"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2: UPI Demo Payment Method */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-5 sm:space-y-6">
              <h3 className="font-serif font-bold text-base sm:text-lg text-[#5C1318] flex items-center gap-2 border-b border-gray-100 pb-3">
                <QrCode className="w-5 h-5 text-[#D96B27]" /> 2. Pay via Demo UPI QR or UPI ID
              </h3>

              {isProcessing ? (
                /* Live 10-Second Verification Countdown */
                <div className="bg-[#FAF6F0] p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] text-center space-y-5">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto flex items-center justify-center">
                    <Loader2 className="w-16 h-16 sm:w-20 sm:h-20 text-[#D96B27] animate-spin" />
                    <span className="absolute font-serif text-xl sm:text-2xl font-bold text-[#5C1318]">{countdown}s</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif font-bold text-lg sm:text-xl text-[#5C1318]">Simulating UPI Payment Verification</h4>
                    <p className="text-[10px] sm:text-xs text-gray-600 max-w-md mx-auto">{statusMessage}</p>
                    <p className="text-[10px] sm:text-[11px] font-semibold text-[#D96B27]">
                      Redirecting to your orders in {countdown} seconds...
                    </p>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden max-w-sm mx-auto">
                    <div
                      className="bg-linear-to-r from-[#5C1318] via-[#D96B27] to-[#D4AF37] h-full transition-all duration-1000 ease-linear rounded-full"
                      style={{ width: `${((10 - countdown) / 10) * 100}%` }}
                    />
                  </div>

                  <button
                    onClick={completeOrderPlacement}
                    className="bg-[#5C1318] text-white font-bold text-[10px] sm:text-xs px-5 sm:px-6 py-2 rounded-xl shadow-sm hover:bg-[#8B0000] transition"
                  >
                    Skip 10s Timer & Complete Order Instantly
                  </button>
                </div>
              ) : (
                /* UPI Payment Form & QR Display */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  
                  {/* Demo QR Code Box */}
                  <div className="bg-[#FAF6F0] p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] text-center space-y-3 flex flex-col items-center">
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#5C1318] bg-[#5C1318]/10 px-3 py-1 rounded-full border border-[#5C1318]/20">
                      Scan QR Code
                    </span>

                    {/* QR Graphic Mockup */}
                    <div className="w-32 h-32 sm:w-44 sm:h-44 bg-white p-2 sm:p-3 rounded-2xl border-2 border-[#5C1318] shadow-md flex flex-col items-center justify-center space-y-2">
                      <div className="w-full h-full bg-gradient-to-br from-[#5C1318] via-[#3D1A1F] to-[#D96B27] p-2 rounded-xl flex flex-col items-center justify-center text-white">
                        <QrCode className="w-16 h-16 sm:w-24 sm:h-24 text-[#D4AF37]" />
                        <span className="text-[7px] sm:text-[9px] font-bold tracking-widest uppercase text-[#D4AF37] pt-1">MAA KESAR UPI</span>
                      </div>
                    </div>

                    <p className="text-[10px] sm:text-[11px] text-gray-600 font-medium">
                      Pay <strong className="text-[#5C1318]">{formatPrice(total)}</strong> using Google Pay, PhonePe, Paytm, or BHIM
                    </p>
                  </div>

                  {/* UPI ID Form */}
                  <form onSubmit={handleStartUpiPayment} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-semibold mb-1 text-gray-700 text-[10px] sm:text-xs">Virtual Payment Address (UPI ID)</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="e.g. 9876543210@paytm or name@upi"
                          className="w-full border border-[#EAD8C0] p-2.5 sm:p-3 rounded-xl bg-[#FAF6F0] font-mono text-[10px] sm:text-xs focus:ring-2 focus:ring-[#5C1318] focus:outline-none"
                        />
                        <Smartphone className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                      </div>
                      <span className="text-[9px] sm:text-[10px] text-gray-400 pt-1 block">Supported: @okicici, @paytm, @ybl, @ibl, @upi</span>
                    </div>

                    <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-[10px] sm:text-[11px] text-amber-800 space-y-1">
                      <p className="font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> 100% Demo Simulation
                      </p>
                      <p>Clicking Pay will start a 10-second verification timer and redirect to your Order Tracking tab.</p>
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedAddress}
                      className={`w-full font-bold text-xs sm:text-sm py-3 sm:py-3.5 px-4 rounded-xl transition shadow-md flex items-center justify-center gap-2 ${
                        selectedAddress
                          ? 'bg-[#D96B27] hover:bg-[#B84A12] text-white cursor-pointer'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Pay {formatPrice(total)} via UPI <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>

                </div>
              )}

            </div>

          </div>

          {/* Right Column: Order Summary Card */}
          <div className="space-y-4">
            <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-4 sticky top-6">
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#5C1318] border-b border-gray-100 pb-3">
                Order Summary ({items.reduce((acc, it) => acc + it.quantity, 0)} Items)
              </h3>

              <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto text-[10px] sm:text-xs space-y-2">
                {items.map((it) => (
                  <div key={it.id} className="pt-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={it.product?.images?.[0]?.url || '/assets/6.webp'}
                        alt={it.product?.title}
                        className="w-8 h-8 sm:w-9 sm:h-9 object-cover rounded-lg border border-gray-200 shrink-0"
                      />
                      <div>
                        <h5 className="font-bold text-gray-900 line-clamp-1 text-[9px] sm:text-xs">{it.product?.title}</h5>
                        <p className="text-[8px] sm:text-[10px] text-gray-500">{it.variant?.label} × {it.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-[#5C1318] text-[9px] sm:text-xs">{formatPrice(it.variant?.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Clickable Available Coupons list */}
              {availableCoupons.length > 0 && (
                <div className="border-t border-gray-100 pt-3 space-y-1.5 text-xs">
                  <span className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Available Promo Codes:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {availableCoupons.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => applyCoupon(c.code)}
                        className={`text-[8px] sm:text-[10px] font-bold px-2 py-1 rounded-lg border transition flex items-center gap-1 cursor-pointer ${
                          couponCode === c.code
                            ? 'bg-[#5C1318] text-white border-[#5C1318]'
                            : 'bg-[#FAF6F0] text-[#5C1318] border-[#EAD8C0] hover:bg-[#5C1318] hover:text-white'
                        }`}
                      >
                        <Tag className="w-3 h-3 text-[#D96B27]" />
                        <span>{c.code}</span>
                        <span className="text-green-700 font-semibold text-[8px] sm:text-[9px]">({c.type === 'PERCENT' ? `${c.value}% OFF` : `${formatPrice(c.value)} OFF`})</span>
                      </button>
                    ))}
                  </div>
                  {couponCode && (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-[10px] sm:text-[11px] bg-green-50 text-green-800 p-2 rounded-lg border border-green-200 mt-1 gap-1">
                      <span>Applied: <strong>{couponCode}</strong></span>
                      <button type="button" onClick={removeCoupon} className="text-red-600 font-bold hover:underline text-[9px] sm:text-[10px]">Remove</button>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-1.5 text-[10px] sm:text-xs border-t border-gray-100 pt-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-700 font-bold">
                    <span>Coupon Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-bold">{shippingFee === 0 ? <span className="text-green-700">FREE</span> : formatPrice(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-bold text-[#5C1318] pt-2 border-t border-gray-200">
                  <span>Total Payable</span>
                  <span className="text-base sm:text-lg text-[#D96B27]">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};