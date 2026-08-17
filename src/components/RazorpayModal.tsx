import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Lock, Smartphone, CreditCard, Landmark, Truck, X } from 'lucide-react';
import { formatPrice } from '../utils/format';

interface RazorpayModalProps {
  isOpen: boolean;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  onSuccess: (paymentId: string, method: string) => void;
  onClose: () => void;
}

export const RazorpayModal: React.FC<RazorpayModalProps> = ({
  isOpen,
  amount,
  customerName,
  customerEmail,
  customerPhone,
  onSuccess,
  onClose,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('user@upi');
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayNow = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const fakePaymentId = `pay_RZP_${Math.floor(10000000 + Math.random() * 90000000)}`;
      let methodName = 'Razorpay UPI';
      if (selectedMethod === 'card') methodName = 'Razorpay Credit Card';
      if (selectedMethod === 'netbanking') methodName = 'Razorpay NetBanking';
      if (selectedMethod === 'cod') methodName = 'Cash on Delivery';
      onSuccess(fakePaymentId, methodName);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden relative">
        
        {/* Razorpay Top Header */}
        <div className="bg-[#0C2340] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-xs tracking-tighter">
              RZP
            </div>
            <div>
              <h3 className="font-bold text-sm leading-none">Maa Kesar Saffron</h3>
              <p className="text-[10px] text-blue-200 mt-0.5">Test Gateway • Order Total</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xl font-extrabold text-blue-300">{formatPrice(amount)}</span>
            <button
              onClick={onClose}
              className="block text-gray-400 hover:text-white text-xs ml-auto mt-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Customer Info Strip */}
        <div className="bg-blue-50 px-4 py-2 text-[11px] text-blue-900 flex justify-between border-b border-blue-100">
          <span className="font-semibold">{customerName || 'Customer'}</span>
          <span>{customerPhone || '+91 9876543210'}</span>
        </div>

        {/* Payment Methods Selection */}
        <div className="p-5 space-y-4">
          <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            Select Payment Method
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedMethod('upi')}
              className={`p-3 rounded-xl border font-medium flex items-center gap-2 transition ${
                selectedMethod === 'upi'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                  : 'border-gray-200 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Smartphone className="w-4 h-4 text-blue-600" />
              <span>UPI / QR</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedMethod('card')}
              className={`p-3 rounded-xl border font-medium flex items-center gap-2 transition ${
                selectedMethod === 'card'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                  : 'border-gray-200 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span>Cards</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedMethod('netbanking')}
              className={`p-3 rounded-xl border font-medium flex items-center gap-2 transition ${
                selectedMethod === 'netbanking'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                  : 'border-gray-200 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Landmark className="w-4 h-4 text-blue-600" />
              <span>NetBanking</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedMethod('cod')}
              className={`p-3 rounded-xl border font-medium flex items-center gap-2 transition ${
                selectedMethod === 'cod'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                  : 'border-gray-200 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Cash on Delivery</span>
            </button>
          </div>

          {/* Method Details Input */}
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs space-y-2">
            {selectedMethod === 'upi' && (
              <div>
                <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                  Virtual Payment Address (VPA / UPI ID)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-blue-600"
                />
                <p className="text-[10px] text-gray-500 mt-1">Accepts GPay, PhonePe, Paytm, BHIM</p>
              </div>
            )}

            {selectedMethod === 'card' && (
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Card Number (4242 4242 4242 4242)"
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  defaultValue="4242 4242 4242 4242"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-1/2 bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none"
                    defaultValue="12/28"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    className="w-1/2 bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none"
                    defaultValue="123"
                  />
                </div>
              </div>
            )}

            {selectedMethod === 'netbanking' && (
              <div className="text-gray-600 text-xs">
                Select Popular Banks: HDFC Bank, State Bank of India, ICICI Bank, Axis Bank.
              </div>
            )}

            {selectedMethod === 'cod' && (
              <div className="text-gray-700 text-xs">
                Pay {formatPrice(amount)} in cash or via UPI QR to the BlueDart / Delhivery courier agent upon delivery.
              </div>
            )}
          </div>

          {/* Pay Action Button */}
          <button
            onClick={handlePayNow}
            disabled={processing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition text-sm flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
          >
            {processing ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing Payment...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" /> Pay {formatPrice(amount)} Securely
              </span>
            )}
          </button>

          <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            256-bit SSL Encryption • Razorpay Certified
          </div>
        </div>

      </div>
    </div>
  );
};
