import React, { useState, useEffect } from 'react';
import { CheckCircle2, Package, ArrowRight, Download } from 'lucide-react';
import { Order } from '../types';
import { orderService } from '../services/orderService';
import { Logo } from '../components/Logo';
import { formatPrice } from '../utils/format';
import toast from 'react-hot-toast';

interface OrderSuccessPageProps {
  orderId: string;
  navigate: (path: string) => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ orderId, navigate }) => {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getOrderById(orderId);
        if (data) {
          setOrder(data);
        } else {
          toast.error("Failed to load order details");
        }
      } catch (err) {
        toast.error("An error occurred while loading your order");
      } finally {
        setLoading(false);
      }
    };
    if (orderId) fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-[#5C1318] rounded-full animate-spin mx-auto"></div>
          <p className="text-xs text-gray-500 font-sans">Generating Maa Kesar order invoice...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen py-20 px-4 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Order Confirmation</h2>
        <p className="text-xs text-gray-600">Order confirmed! You will receive an email invoice shortly.</p>
        <button
          onClick={() => navigate('/account?tab=shop')}
          className="bg-[#D96B27] text-white font-bold text-xs px-6 py-3 rounded-xl hover:bg-[#B84A12] transition"
        >
          Return to Customer Portal
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-8 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
      {/* Hide browser timestamp, header title, & localhost URL when printing + force crisp logo color */}
      <style>{`
        @media print {
          @page {
            margin: 0;
            size: auto;
          }
          html, body {
            background-color: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 8mm 12mm !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
            border: 1px solid #e5e7eb !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .logo-text-gradient,
          .logo-text-gradient-alt {
            -webkit-text-fill-color: #5C1318 !important;
            color: #5C1318 !important;
            background: none !important;
          }
        }
      `}</style>

      <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Celebration Banner */}
        <div className="bg-[#5C1318] text-white p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 text-center space-y-3 shadow-xl print:hidden">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green-500/20 text-green-400 border border-green-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            Order Confirmed #{order.orderNumber}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold">Thank You, {order.customerName}!</h1>
          <p className="text-[10px] sm:text-xs text-[#EAD8C0] max-w-md mx-auto px-4">
            Your 100% Grade-1 Kashmir Mongra Saffron order has been placed successfully. A confirmation receipt has been dispatched to <strong className="text-white">{order.customerEmail}</strong>.
          </p>
        </div>

        {/* Order Delivery Tracker */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-2xs space-y-4 text-xs print:hidden">
          <h3 className="font-serif text-base font-bold text-[#5C1318]">Delivery Progress</h3>
          <div className="grid grid-cols-4 gap-1 sm:gap-2 text-center text-[9px] sm:text-[10px] font-bold">
            <div className="space-y-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-600 text-white flex items-center justify-center mx-auto text-[10px] sm:text-xs">✓</div>
              <span className="text-green-800 text-[8px] sm:text-[10px]">Order Paid</span>
            </div>
            <div className="space-y-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D96B27] text-white flex items-center justify-center mx-auto text-sm">📦</div>
              <span className="text-[#D96B27] text-[8px] sm:text-[10px]">Kashmir Packing</span>
            </div>
            <div className="space-y-1 opacity-50">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center mx-auto text-sm">🚚</div>
              <span className="text-[8px] sm:text-[10px]">Dispatched</span>
            </div>
            <div className="space-y-1 opacity-50">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center mx-auto text-sm">🏠</div>
              <span className="text-[8px] sm:text-[10px]">Delivered</span>
            </div>
          </div>
        </div>

        {/* Official Tax Invoice Card */}
        <div id="tax-invoice" className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-md space-y-5 sm:space-y-6 text-xs text-gray-700 print:shadow-none">
          
          {/* Branded Logo & Tax Invoice Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#EAD8C0] pb-5 sm:pb-6">
            <div className="space-y-1">
              <Logo size="sm" showTagline={true} />
              <p className="text-[9px] sm:text-[10px] text-[#D96B27] font-bold uppercase tracking-wider pt-1">
                100% Pure Kashmir Grade-1 Mongra Saffron • ISO 3632 Certified
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1 w-full sm:w-auto">
              <span className="inline-block bg-[#5C1318] text-[#D4AF37] font-bold text-[9px] sm:text-[10px] uppercase tracking-widest px-3 py-1 rounded-full mb-1">
                Official Tax Invoice
              </span>
              <h4 className="font-serif font-bold text-sm text-[#5C1318]">Invoice #{order.orderNumber}</h4>
              <p className="text-[10px] sm:text-[11px] text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <button
                onClick={() => window.print()}
                className="bg-[#5C1318] hover:bg-[#3D1A1F] text-white px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold transition shadow-sm inline-flex items-center gap-2 print:hidden mt-2 w-full sm:w-auto justify-center"
              >
                <Download className="w-4 h-4 text-[#D4AF37]" /> Download / Print PDF
              </button>
            </div>
          </div>

          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF6F0] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#EAD8C0]/60">
            <div className="space-y-0.5">
              <h4 className="font-bold text-[#5C1318] mb-1 text-[10px] sm:text-xs">Shipping Address:</h4>
              <p className="font-medium text-[10px] sm:text-xs">{order.customerName}</p>
              <p className="text-[10px] sm:text-xs">{order.shippingAddress.line1}, {order.shippingAddress.line2}</p>
              <p className="text-[10px] sm:text-xs">{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
              <p className="text-[10px] sm:text-xs">Phone: {order.customerPhone}</p>
            </div>

            <div className="space-y-0.5">
              <h4 className="font-bold text-[#5C1318] mb-1 text-[10px] sm:text-xs">Payment Method:</h4>
              <p className="font-medium text-green-700 text-[10px] sm:text-xs">{order.paymentMethod}</p>
              <p className="text-[9px] sm:text-[11px] text-gray-500">Transaction ID: {order.paymentId}</p>
              <p className="text-[9px] sm:text-[11px] text-gray-500 mt-1 sm:mt-2">Estimated Delivery: 3-5 Business Days</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#5C1318]">Purchased Products</h4>
            <div className="divide-y divide-gray-100 border rounded-xl sm:rounded-2xl overflow-hidden">
              {order.items.map((item) => (
                <div key={item.id} className="p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between bg-white text-xs gap-2 sm:gap-3">
                  <div className="flex items-center gap-3">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.title} referrerPolicy="no-referrer" className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg border" />
                    )}
                    <div>
                      <h5 className="font-bold text-[#5C1318] text-[10px] sm:text-xs">{item.title}</h5>
                      <p className="text-[9px] sm:text-[10px] text-gray-500">Variant: {item.variantLabel} × {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-[10px] sm:text-xs">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-1.5 text-[10px] sm:text-xs text-right pt-2 border-t border-gray-100">
            <p>Subtotal: <strong className="text-gray-900">{formatPrice(order.subtotal)}</strong></p>
            {order.discount > 0 && <p className="text-green-700">Coupon Discount: <strong>-{formatPrice(order.discount)}</strong></p>}
            <p>Shipping: <strong>{order.shippingFee === 0 ? 'FREE' : formatPrice(order.shippingFee)}</strong></p>
            <p className="text-base sm:text-lg font-bold text-[#5C1318] pt-2">Total Paid: <span className="text-[#D96B27]">{formatPrice(order.total)}</span></p>
          </div>

          {/* Invoice Footer Guarantee & Seal */}
          <div className="border-t border-[#EAD8C0] pt-4 text-center text-[9px] sm:text-[10px] text-gray-500 space-y-0.5 font-medium">
            <p>This is an official computer-generated Tax Invoice for your purchase from Maa Kesar. No physical signature required.</p>
            <p className="text-[#5C1318] font-bold text-[10px] sm:text-xs">Maa Kesar — One Land. One Legacy. Kashmir, India.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-4 print:hidden">
          <button
            onClick={() => navigate('/account?tab=orders')}
            className="bg-[#5C1318] hover:bg-[#3D1A1F] text-white font-bold text-xs px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl transition shadow-md inline-flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Package className="w-4 h-4 text-[#D4AF37]" /> Track Order in My Account
          </button>
          <button
            onClick={() => navigate('/account?tab=shop')}
            className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-xs px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl transition shadow-md inline-flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            Continue Shopping in Portal <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};