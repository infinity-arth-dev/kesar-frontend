import React, { useState, useEffect } from 'react';
import {
  Package,
  ShoppingBag,
  ShoppingCart,
  Heart,
  User as UserIcon,
  MapPin,
  LogOut,
  ArrowRight,
  Plus,
  Trash2,
  ExternalLink,
  LayoutDashboard,
  Clock,
  Tag,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Logo } from '../components/Logo';
import { orderService } from '../services/orderService';
import { productService } from '../services/productService';
import { formatPrice } from '../utils/format';
import { Product, Order, Address } from '../types';
import toast from 'react-hot-toast';

interface AccountPageProps {
  navigate: (path: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ navigate }) => {
  const { user, isAuthenticated, logout, isAdmin, updateUserAddress } = useAuth();
  const {
    items: cartItems,
    addToCart,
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
    totalCount,
  } = useCart();
  const { wishlistIds, toggleWishlist } = useWishlist();

  const [activeTab, setActiveTabState] = useState<
    'dashboard' | 'orders' | 'shop' | 'cart' | 'wishlist' | 'profile'
  >(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTab = params.get('tab');
    const validTabs = ['dashboard', 'orders', 'shop', 'cart', 'wishlist', 'profile'];
    if (urlTab && validTabs.includes(urlTab)) {
      return urlTab as any;
    }
    const savedTab = localStorage.getItem('mk_account_active_tab');
    if (savedTab && validTabs.includes(savedTab)) {
      return savedTab as any;
    }
    return 'dashboard';
  });

  const setActiveTab = (
    tab: 'dashboard' | 'orders' | 'shop' | 'cart' | 'wishlist' | 'profile'
  ) => {
    setActiveTabState(tab);
    localStorage.setItem('mk_account_active_tab', tab);
    const newUrl = tab === 'dashboard' ? '/account' : `/account?tab=${tab}`;
    window.history.replaceState({}, '', newUrl);
  };

  // Data states
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  // Address Modal / Form State
  const [addressModal, setAddressModal] = useState(false);
  const [addrName, setAddrName] = useState('');
  const [addrLine1, setAddrLine1] = useState('');
  const [addrLine2, setAddrLine2] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPincode, setAddrPincode] = useState('');
  const [addrPhone, setAddrPhone] = useState('');

  const openNewAddressModal = () => {
    setAddrName(user?.name || '');
    setAddrPhone(user?.phone || '');
    setAddrLine1('');
    setAddrLine2('');
    setAddrCity('');
    setAddrState('');
    setAddrPincode('');
    setAddressModal(true);
  };

  // Coupon state for Cart Tab
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/account/login');
      return;
    }

    if (isAdmin) {
      navigate('/admin');
      return;
    }

    fetchUserOrders();
    fetchShopProducts();
  }, [user, isAuthenticated, isAdmin]);

  const fetchUserOrders = async () => {
    if (!user?.id) return;
    setLoadingOrders(true);
    try {
      const data = await orderService.getUserOrders(user.id);
      setOrders(data);
    } catch (err) {
      toast.error('Error fetching user orders');
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchShopProducts = async () => {
    setLoadingProducts(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      toast.error('Error fetching products');
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrName || !addrLine1 || !addrCity || !addrState || !addrPincode) return;

    const newAddress: Address = {
      id: `addr-${Date.now()}`,
      userId: user?.id || '',
      name: addrName,
      line1: addrLine1,
      line2: addrLine2,
      city: addrCity,
      state: addrState,
      pincode: addrPincode,
      country: 'India',
      phone: addrPhone || user?.phone || '',
    };

    updateUserAddress(newAddress);
    setAddressModal(false);
  };

  const handleApplyCouponInTab = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    const res = await applyCoupon(couponCodeInput.trim().toUpperCase());
    if (res.success) {
      setCouponMsg({ type: 'success', text: res.message || 'Coupon code applied!' });
      setCouponCodeInput('');
    } else {
      setCouponMsg({ type: 'error', text: res.message || 'Invalid coupon code' });
    }
  };

  if (!isAuthenticated || isAdmin) return null;

  return (
    <div className="bg-[#FAF6F0] min-h-screen flex flex-col md:flex-row font-sans">
      {/* Left Sidebar Navigation */}
      <aside className="w-full md:w-64 lg:w-72 bg-[#FDFBF7] text-[#2D2A26] flex flex-col justify-start p-4 md:p-6 border-b md:border-b-0 md:border-r border-[#EAD8C0] shadow-sm shrink-0 space-y-6">
        {/* Top Logo Section */}
        <div className="space-y-3 pb-4 md:pb-6 border-b border-[#EAD8C0] text-center flex flex-col items-center">
          <Logo size="md" variant="header" onClick={() => navigate('/')} />
          <div className="inline-block bg-[#5C1318]/10 border border-[#5C1318]/20 text-[#5C1318] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full font-sans">
            Customer Account Portal
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="grid grid-cols-2 md:grid-cols-1 gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-2xl font-bold text-[10px] md:text-xs transition font-sans ${
              activeTab === 'dashboard'
                ? 'bg-[#5C1318] text-white shadow-md'
                : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0" />
            <span className="truncate">Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-2xl font-bold text-[10px] md:text-xs transition font-sans ${
              activeTab === 'orders'
                ? 'bg-[#5C1318] text-white shadow-md'
                : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
            }`}
          >
            <Package className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0" />
            <span className="truncate">My Orders</span>
          </button>

          <button
            onClick={() => setActiveTab('shop')}
            className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-2xl font-bold text-[10px] md:text-xs transition font-sans ${
              activeTab === 'shop'
                ? 'bg-[#5C1318] text-white shadow-md'
                : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0" />
            <span className="truncate">Shop Saffron</span>
          </button>

          <button
            onClick={() => setActiveTab('cart')}
            className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-2xl font-bold text-[10px] md:text-xs transition font-sans ${
              activeTab === 'cart'
                ? 'bg-[#5C1318] text-white shadow-md'
                : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
            }`}
          >
            <ShoppingCart className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0" />
            <span className="truncate">My Cart</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-2xl font-bold text-[10px] md:text-xs transition font-sans ${
              activeTab === 'wishlist'
                ? 'bg-[#5C1318] text-white shadow-md'
                : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
            }`}
          >
            <Heart className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0" />
            <span className="truncate">My Wishlist</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-2xl font-bold text-[10px] md:text-xs transition font-sans ${
              activeTab === 'profile'
                ? 'bg-[#5C1318] text-white shadow-md'
                : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
            }`}
          >
            <UserIcon className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0" />
            <span className="truncate">Profile & Addresses</span>
          </button>
        </nav>

        {/* Sidebar Sign Out */}
        <div className="pt-4 border-t border-[#EAD8C0]">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[10px] md:text-xs font-bold py-2.5 px-4 rounded-xl transition font-sans"
          >
            <LogOut className="w-3.5 h-3.5 md:w-4 md:h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 p-4 md:p-6 lg:p-10 space-y-6 md:space-y-8 overflow-y-auto font-sans">
        {/* Top Customer Greeting Banner */}
        <div className="bg-[#5C1318] text-white p-3 sm:p-4 rounded-xl md:rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-[#D96B27] flex items-center justify-center text-sm md:text-base font-bold text-white border border-[#D4AF37] shadow-md shrink-0 font-sans">
              {user?.name?.charAt(0).toUpperCase() || 'M'}
            </div>
            <div className="flex items-baseline gap-1.5 md:gap-2">
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] font-sans">
                Welcome Back,
              </span>
              <h1 className="text-sm md:text-lg font-bold text-white font-sans">
                {user?.name}
              </h1>
            </div>
          </div>
          
          <span className="hidden sm:inline-block text-[9px] md:text-[10px] bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 px-2 md:px-3 py-1 rounded-full font-bold shrink-0 font-sans">
            👑 Maa Kesar Loyal Member
          </span>
        </div>

        {/* Tab 0: Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 md:space-y-8">
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
              {/* Total Orders Card */}
              <div
                onClick={() => setActiveTab('orders')}
                className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-500 font-sans">
                    Orders Placed
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF6F0] flex items-center justify-center text-[#5C1318] border border-[#EAD8C0]">
                    <Package className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#5C1318] font-sans">
                  {orders.length}
                </div>
                <p className="text-[9px] md:text-[10px] text-[#D96B27] font-semibold flex items-center gap-1 font-sans">
                  View order history <ArrowRight className="w-3 h-3" />
                </p>
              </div>

              {/* Cart Items Card */}
              <div
                onClick={() => setActiveTab('cart')}
                className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-500 font-sans">
                    Cart Items
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[#FAF6F0] flex items-center justify-center text-[#D96B27] border border-[#EAD8C0]">
                    <ShoppingCart className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#5C1318] font-sans">
                  {totalCount}
                </div>
                <p className="text-[9px] md:text-[10px] text-[#D96B27] font-semibold flex items-center gap-1 font-sans">
                  Review & checkout <ArrowRight className="w-3 h-3" />
                </p>
              </div>

              {/* Wishlist Card */}
              <div
                onClick={() => setActiveTab('wishlist')}
                className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-500 font-sans">
                    Saved Wishlist
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-red-50 flex items-center justify-center text-red-600 border border-red-100">
                    <Heart className="w-4 h-4 fill-red-600" />
                  </div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#5C1318] font-sans">
                  {wishlistIds.length}
                </div>
                <p className="text-[9px] md:text-[10px] text-[#D96B27] font-semibold flex items-center gap-1 font-sans">
                  View saved items <ArrowRight className="w-3 h-3" />
                </p>
              </div>
            </div>

            {/* Last Order Status Snapshot Section */}
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base md:text-lg font-bold text-[#5C1318] flex items-center gap-2 font-sans">
                  <Clock className="w-4 h-4 md:w-5 md:h-5 text-[#D96B27]" /> Recent Order Snapshot
                </h3>
                {orders.length > 0 && (
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-[10px] md:text-xs font-bold text-[#D96B27] hover:underline flex items-center gap-1 font-sans"
                  >
                    View All Orders <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  </button>
                )}
              </div>

              {orders.length > 0 ? (
                <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-3 md:space-y-4 text-[10px] md:text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-3 gap-2">
                    <div>
                      <span className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                        Order #{orders[0].orderNumber}
                      </span>
                      <span className="text-gray-400 text-[10px] md:text-[11px] ml-2 font-sans">
                        Placed on {new Date(orders[0].createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="bg-green-100 text-green-800 text-[10px] md:text-[11px] font-bold px-2 md:px-3 py-1 rounded-full border border-green-200 self-start sm:self-auto font-sans">
                      {orders[0].status}
                    </span>
                  </div>

                  <div className="divide-y divide-gray-50">
                    {orders[0].items.map((it) => (
                      <div
                        key={it.id}
                        className="py-2 md:py-2.5 flex items-center justify-between gap-3 md:gap-4"
                      >
                        <div className="flex items-center gap-2 md:gap-3">
                          <img
                            src={it.imageUrl || '/assets/6.webp'}
                            alt={it.title}
                            className="w-10 h-10 object-cover rounded-xl border border-gray-200 shrink-0"
                          />
                          <div>
                            <h5 className="font-bold text-gray-900 text-[10px] md:text-xs font-sans">
                              {it.title}
                            </h5>
                            <p className="text-[10px] md:text-[11px] text-gray-500 font-sans">
                              {it.variantLabel} × {it.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="font-bold text-[#5C1318] text-[10px] md:text-xs font-sans">
                          {formatPrice(it.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-gray-100 pt-3 gap-2 text-[10px] md:text-xs">
                    <div className="text-gray-600 font-sans">
                      Total Paid:{' '}
                      <strong className="text-gray-900 font-sans">{formatPrice(orders[0].total)}</strong>
                    </div>
                    <button
                      onClick={() =>
                        navigate(`/checkout/success?orderId=${orders[0].id}`)
                      }
                      className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-3 md:px-4 py-2 rounded-xl transition flex items-center gap-1.5 self-end sm:self-auto shadow-xs font-sans"
                    >
                      View Invoice & Live Tracking{' '}
                      <ExternalLink className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm text-center space-y-3">
                  <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                    Your Kashmir Saffron Journey Starts Here
                  </h4>
                  <p className="text-[10px] md:text-xs text-gray-600 max-w-md mx-auto font-sans">
                    You haven't placed any orders yet. Explore our 100% pure Grade-1
                    Mongra saffron harvest from Pampore, Kashmir.
                  </p>
                  <button
                    onClick={() => setActiveTab('shop')}
                    className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-5 md:px-6 py-2 md:py-2.5 rounded-xl shadow-md transition font-sans"
                  >
                    Explore Saffron Catalog
                  </button>
                </div>
              )}
            </div>

            {/* Quick Links Shortcuts Grid */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-base md:text-lg font-bold text-[#5C1318] font-sans">
                Quick Shortcuts
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 text-[10px] md:text-xs">
                <div
                  onClick={() => setActiveTab('orders')}
                  className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2 group"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#5C1318] text-[#D4AF37] flex items-center justify-center group-hover:scale-105 transition">
                    <Package className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                    Track My Orders
                  </h4>
                  <p className="text-gray-500 text-[10px] md:text-[11px] font-sans">
                    View full order history, status badges & tax invoices.
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('shop')}
                  className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2 group"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#D96B27] text-white flex items-center justify-center group-hover:scale-105 transition">
                    <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                    Shop Pure Saffron
                  </h4>
                  <p className="text-gray-500 text-[10px] md:text-[11px] font-sans">
                    Browse Grade-1 Mongra Saffron, gift boxes & value packs.
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('cart')}
                  className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2 group"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#5C1318] text-[#D4AF37] flex items-center justify-center group-hover:scale-105 transition">
                    <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                    Cart & Checkout
                  </h4>
                  <p className="text-gray-500 text-[10px] md:text-[11px] font-sans">
                    Review active cart items & apply promo discount codes.
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('profile')}
                  className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm hover:shadow-md transition cursor-pointer space-y-2 group"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#D96B27] text-white flex items-center justify-center group-hover:scale-105 transition">
                    <UserIcon className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                    Manage Addresses
                  </h4>
                  <p className="text-gray-500 text-[10px] md:text-[11px] font-sans">
                    Update personal profile details & saved delivery addresses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: My Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h3 className="text-lg md:text-xl font-bold text-[#5C1318] flex items-center gap-2 font-sans">
                <Package className="w-4 h-4 md:w-5 md:h-5 text-[#D96B27]" /> Order History & Live Tracking
              </h3>
              <button
                onClick={() => setActiveTab('shop')}
                className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-3 md:px-4 py-2 rounded-xl transition font-sans"
              >
                + Place New Order
              </button>
            </div>

            {loadingOrders ? (
              <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-[#EAD8C0] text-center text-[10px] md:text-xs text-gray-500 font-sans">
                Loading order history...
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl border border-[#EAD8C0] text-center space-y-4 shadow-sm">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FAF6F0] rounded-xl md:rounded-2xl flex items-center justify-center mx-auto text-[#5C1318] border border-[#EAD8C0]">
                  <Package className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h4 className="font-bold text-base md:text-lg text-[#5C1318] font-sans">
                  No Orders Yet
                </h4>
                <p className="text-[10px] md:text-xs text-gray-600 max-w-sm mx-auto font-sans">
                  You haven't placed any saffron orders yet. Explore our Grade-1 Kashmir
                  harvest and place your first order.
                </p>
                <button
                  onClick={() => setActiveTab('shop')}
                  className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-5 md:px-6 py-2.5 md:py-3 rounded-xl shadow-md transition font-sans"
                >
                  Explore Saffron Products
                </button>
              </div>
            ) : (
              <div className="space-y-3 md:space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-3 md:space-y-4 text-[10px] md:text-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-3 gap-2">
                      <div>
                        <span className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                          Order #{ord.orderNumber}
                        </span>
                        <span className="text-gray-400 text-[10px] md:text-[11px] ml-2 font-sans">
                          Placed on {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-green-100 text-green-800 text-[10px] md:text-[11px] font-bold px-2 md:px-3 py-1 rounded-full border border-green-200 font-sans">
                          {ord.status}
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-gray-50">
                      {ord.items.map((it) => (
                        <div
                          key={it.id}
                          className="py-2 md:py-3 flex items-center justify-between gap-3 md:gap-4"
                        >
                          <div className="flex items-center gap-2 md:gap-3">
                            <img
                              src={it.imageUrl || '/assets/6.webp'}
                              alt={it.title}
                              className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-xl border border-gray-200 shrink-0"
                            />
                            <div>
                              <h5 className="font-bold text-gray-900 text-[10px] md:text-xs font-sans">
                                {it.title}
                              </h5>
                              <p className="text-[10px] md:text-[11px] text-gray-500 font-sans">
                                {it.variantLabel} × {it.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-bold text-[#5C1318] text-[10px] md:text-xs font-sans">
                            {formatPrice(it.price * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-gray-100 pt-3 gap-2 text-[10px] md:text-xs">
                      <div className="text-gray-600 font-sans">
                        Total Amount Paid:{' '}
                        <strong className="text-gray-900 text-sm font-sans">{formatPrice(ord.total)}</strong>
                      </div>
                      <button
                        onClick={() =>
                          navigate(`/checkout/success?orderId=${ord.id}`)
                        }
                        className="text-[#D96B27] font-bold hover:underline flex items-center gap-1 text-[10px] md:text-xs self-end sm:self-auto font-sans"
                      >
                        View Invoice & Receipt{' '}
                        <ExternalLink className="w-3 h-3 md:w-3.5 md:h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Shop Saffron */}
        {activeTab === 'shop' && (
          <div className="space-y-4 md:space-y-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-[#5C1318] font-sans">
                Pure Kashmir Saffron Catalog
              </h3>
              <p className="text-[10px] md:text-xs text-gray-600 font-sans">
                Directly order authentic Grade-1 Mongra Saffron from Pampore, Kashmir.
              </p>
            </div>

            {loadingProducts ? (
              <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-[#EAD8C0] text-center text-[10px] md:text-xs text-gray-500 font-sans">
                Loading products...
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {products.map((p) => {
                  const firstVariant = p.variants[0] || {
                    id: 'v1',
                    price: p.basePrice,
                    label: '1g Pack',
                  };
                  return (
                    <div
                      key={p.id}
                      className="bg-white rounded-2xl md:rounded-3xl border border-[#EAD8C0] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between p-4 md:p-5 space-y-3 md:space-y-4"
                    >
                      <div className="space-y-2 md:space-y-3">
                        <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#EAD8C0]/50 aspect-square">
                          <img
                            src={p.images[0]?.url || '/assets/6.webp'}
                            alt={p.title}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p.id)}
                            className="absolute top-2 right-2 md:top-3 md:right-3 w-8 h-8 md:w-8.5 md:h-8.5 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-md hover:scale-110 transition border border-[#EAD8C0]/50"
                            title={
                              wishlistIds.includes(p.id)
                                ? 'Saved in Wishlist'
                                : 'Save to Wishlist'
                            }
                          >
                            <Heart
                              className={`w-3.5 h-3.5 md:w-4 md:h-4 transition ${
                                wishlistIds.includes(p.id)
                                  ? 'fill-red-500 text-red-500'
                                  : 'text-gray-400 hover:text-red-500'
                              }`}
                            />
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] md:text-[10px] text-[#D96B27] font-bold uppercase tracking-wider font-sans">
                            {p.categoryName || 'Pure Saffron'}
                          </span>
                          <h4 className="font-bold text-sm md:text-base text-[#5C1318] line-clamp-1 font-sans">
                            {p.title}
                          </h4>
                          {p.subtitle && (
                            <p className="text-[10px] md:text-xs text-gray-500 line-clamp-1 font-sans">
                              {p.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="font-bold text-[#5C1318] text-base md:text-lg font-sans">
                            {formatPrice(p.basePrice)}
                          </span>
                          {p.compareAtPrice && (
                            <span className="line-through text-gray-400 text-[10px] md:text-xs font-sans">
                              {formatPrice(p.compareAtPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
                        <button
                          onClick={() => {
                            addToCart(p, firstVariant, 1);
                          }}
                          className="bg-[#FAF6F0] hover:bg-[#5C1318] text-[#5C1318] hover:text-white font-bold text-[10px] md:text-xs py-2 md:py-2.5 rounded-xl border border-[#EAD8C0] transition flex items-center justify-center gap-1 font-sans"
                        >
                          <ShoppingCart className="w-3 h-3 md:w-3.5 md:h-3.5" /> Add to Cart
                        </button>
                        <button
                          onClick={() => {
                            addToCart(p, firstVariant, 1);
                            setActiveTab('cart');
                          }}
                          className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs py-2 md:py-2.5 rounded-xl transition shadow-xs font-sans"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: My Cart */}
        {activeTab === 'cart' && (
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-lg md:text-xl font-bold text-[#5C1318] flex items-center gap-2 font-sans">
              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[#D96B27]" /> Shopping Cart & Promo Checkout
            </h3>

            {cartItems.length === 0 ? (
              <div className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl border border-[#EAD8C0] text-center space-y-4 shadow-sm">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FAF6F0] rounded-xl md:rounded-2xl flex items-center justify-center mx-auto text-[#5C1318] border border-[#EAD8C0]">
                  <ShoppingCart className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h4 className="font-bold text-base md:text-lg text-[#5C1318] font-sans">
                  Your Cart is Currently Empty
                </h4>
                <p className="text-[10px] md:text-xs text-gray-600 max-w-sm mx-auto font-sans">
                  Looks like you haven't added any pure saffron packs to your cart yet.
                </p>
                <button
                  onClick={() => setActiveTab('shop')}
                  className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-5 md:px-6 py-2.5 md:py-3 rounded-xl shadow-md transition font-sans"
                >
                  Browse Products Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                {/* Cart Items List */}
                <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-3 md:space-y-4">
                  <div className="divide-y divide-gray-100">
                    {cartItems.map((item) => {
                      const liveProd =
                        products.find(
                          (p) =>
                            p.id === item.productId ||
                            p.slug === item.product?.slug
                        ) || item.product;
                      const imageUrl =
                        liveProd?.images?.[0]?.url ||
                        item.product?.images?.[0]?.url ||
                        '/assets/6.webp';
                      return (
                        <div
                          key={item.id}
                          className="py-3 md:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 md:gap-4 text-[10px] md:text-xs"
                        >
                          <div className="flex items-center gap-3 md:gap-4">
                            <img
                              src={imageUrl}
                              alt={liveProd?.title || item.product?.title}
                              className="w-14 h-14 md:w-16 md:h-16 object-cover rounded-xl md:rounded-2xl border border-gray-200 shrink-0"
                            />
                            <div>
                              <h5 className="font-bold text-[#5C1318] text-[10px] md:text-sm font-sans">
                                {liveProd?.title || item.product?.title}
                              </h5>
                              <p className="text-gray-500 text-[10px] md:text-[11px] font-sans">
                                Variant: {item.variant.label}
                              </p>
                              <p className="font-bold text-[#D96B27] pt-1 text-[10px] md:text-xs font-sans">
                                {formatPrice(item.variant.price)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 md:gap-4 self-end sm:self-auto">
                            <div className="flex items-center border border-[#EAD8C0] rounded-xl bg-[#FAF6F0]">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                className="px-2 md:px-2.5 py-1 text-gray-600 font-bold hover:bg-gray-200 rounded-l-xl text-[10px] md:text-xs font-sans"
                              >
                                -
                              </button>
                              <span className="px-2 md:px-3 font-bold text-gray-900 text-[10px] md:text-xs font-sans">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="px-2 md:px-2.5 py-1 text-gray-600 font-bold hover:bg-gray-200 rounded-r-xl text-[10px] md:text-xs font-sans"
                              >
                                +
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-1.5 md:p-2 text-red-500 hover:bg-red-50 rounded-xl transition"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Summary & Checkout Card */}
                <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-4 md:space-y-6 self-start">
                  <h4 className="font-bold text-sm md:text-base text-[#5C1318] border-b pb-3 font-sans">
                    Order Summary
                  </h4>

                  {/* Coupon Code Input */}
                  <form
                    onSubmit={handleApplyCouponInTab}
                    className="space-y-2 text-[10px] md:text-xs"
                  >
                    <label className="block font-semibold text-gray-700 font-sans">
                      Promo Code / Coupon
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCodeInput}
                        onChange={(e) => setCouponCodeInput(e.target.value)}
                        placeholder="e.g. KESAR10"
                        className="flex-1 min-w-0 bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-2 md:p-2.5 uppercase font-mono text-[10px] md:text-xs focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="bg-[#5C1318] text-white font-bold px-2 md:px-3 py-2 md:py-2.5 rounded-xl hover:bg-[#3D1A1F] transition text-[10px] md:text-xs shrink-0 font-sans"
                      >
                        Apply
                      </button>
                    </div>

                    {couponMsg && (
                      <p
                        className={`text-[10px] md:text-[11px] font-semibold font-sans ${
                          couponMsg.type === 'success'
                            ? 'text-green-700'
                            : 'text-red-600'
                        }`}
                      >
                        {couponMsg.text}
                      </p>
                    )}

                    {couponCode && (
                      <div className="flex items-center justify-between bg-green-50 text-green-800 p-2 rounded-xl border border-green-200">
                        <span className="font-mono font-bold text-[10px] md:text-xs">
                          Applied: {couponCode}
                        </span>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="text-[10px] md:text-xs text-red-600 font-bold hover:underline font-sans"
                        >
                          Remove
                        </button>
                      </div>
                    )}

                    {/* Clickable Available Coupons list */}
                    {availableCoupons.length > 0 && !couponCode && (
                      <div className="pt-2 space-y-1.5 border-t border-gray-100">
                        <span className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-wider block font-sans">
                          Available Promo Codes:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {availableCoupons.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setCouponCodeInput(c.code);
                                applyCoupon(c.code);
                              }}
                              className="text-[9px] md:text-[10px] font-bold bg-[#FAF6F0] text-[#5C1318] border border-[#EAD8C0] px-2 md:px-2.5 py-1 rounded-lg hover:bg-[#5C1318] hover:text-white transition flex items-center gap-1 cursor-pointer font-sans"
                            >
                              <Tag className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#D96B27]" />
                              <span>{c.code}</span>
                              <span className="text-green-700 font-semibold">
                                ({c.type === 'PERCENT'
                                  ? `${c.value}% OFF`
                                  : `${formatPrice(c.value)} OFF`}
                                )
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </form>

                  {/* Pricing Breakdown */}
                  <div className="space-y-2 text-[10px] md:text-xs text-gray-700 border-t pt-3">
                    <div className="flex justify-between">
                      <span className="font-sans">Subtotal</span>
                      <span className="font-bold text-gray-900 font-sans">{formatPrice(subtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-700 font-semibold">
                        <span className="font-sans">Discount</span>
                        <span className="font-sans">- {formatPrice(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="font-sans">Express Shipping</span>
                      <span className="font-sans">
                        {shippingFee === 0 ? (
                          <strong className="text-green-700 font-sans">FREE</strong>
                        ) : (
                          formatPrice(shippingFee)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs md:text-sm font-bold text-[#5C1318] border-t pt-3">
                      <span className="font-sans">Total</span>
                      <span className="font-sans">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate('/payment')}
                    className="w-full bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs py-3 md:py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 font-sans"
                  >
                    Proceed to Checkout <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: My Wishlist */}
        {activeTab === 'wishlist' && (
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-lg md:text-xl font-bold text-[#5C1318] flex items-center gap-2 font-sans">
              <Heart className="w-4 h-4 md:w-5 md:h-5 text-red-500 fill-red-500" /> Saved Wishlist Items
            </h3>

            {wishlistProducts.length === 0 ? (
              <div className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl border border-[#EAD8C0] text-center space-y-4 shadow-sm">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FAF6F0] rounded-xl md:rounded-2xl flex items-center justify-center mx-auto text-red-500 border border-[#EAD8C0]">
                  <Heart className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h4 className="font-bold text-base md:text-lg text-[#5C1318] font-sans">
                  Your Wishlist is Empty
                </h4>
                <p className="text-[10px] md:text-xs text-gray-600 max-w-sm mx-auto font-sans">
                  Save your favorite pure saffron packs here while browsing.
                </p>
                <button
                  onClick={() => setActiveTab('shop')}
                  className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-5 md:px-6 py-2.5 md:py-3 rounded-xl shadow-md transition font-sans"
                >
                  Explore Saffron Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {wishlistProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl md:rounded-3xl border border-[#EAD8C0] overflow-hidden shadow-sm p-4 md:p-5 space-y-3 md:space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-2 md:space-y-3">
                      <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-[#FAF6F0] aspect-square">
                        <img
                          src={product.images[0]?.url || '/assets/6.webp'}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                          {product.title}
                        </h4>
                        <p className="font-bold text-[#D96B27] text-[10px] md:text-sm pt-1 font-sans">
                          {formatPrice(product.basePrice)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                      <button
                        onClick={() => {
                          const v = product.variants[0] || {
                            id: 'v1',
                            price: product.basePrice,
                            label: '1g Pack',
                          };
                          addToCart(product, v, 1);
                        }}
                        className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs py-2 md:py-2.5 rounded-xl transition font-sans"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[10px] md:text-xs py-2 md:py-2.5 rounded-xl border border-red-200 transition font-sans"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Profile & Saved Addresses */}
        {activeTab === 'profile' && (
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h3 className="text-lg md:text-xl font-bold text-[#5C1318] flex items-center gap-2 font-sans">
                <UserIcon className="w-4 h-4 md:w-5 md:h-5 text-[#D96B27]" /> Profile Details & Saved Shipping Addresses
              </h3>
              <button
                onClick={openNewAddressModal}
                className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] md:text-xs px-3 md:px-4 py-2 rounded-xl flex items-center gap-1.5 transition font-sans"
              >
                <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" /> Add Delivery Address
              </button>
            </div>

            {/* Profile Info Card */}
            <div className="bg-white p-4 md:p-6 lg:p-8 rounded-2xl md:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-4">
              <h4 className="font-bold text-sm md:text-base text-[#5C1318] border-b pb-3 font-sans">
                Personal Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[10px] md:text-xs">
                <div>
                  <span className="text-gray-500 block font-sans">Full Name</span>
                  <strong className="text-gray-900 text-xs md:text-sm font-sans">
                    {user?.name}
                  </strong>
                </div>
                <div>
                  <span className="text-gray-500 block font-sans">Email Address</span>
                  <strong className="text-gray-900 text-xs md:text-sm font-sans">
                    {user?.email}
                  </strong>
                </div>
                <div>
                  <span className="text-gray-500 block font-sans">Phone Number</span>
                  <strong className="text-gray-900 text-xs md:text-sm font-sans">
                    {user?.phone || 'Not provided'}
                  </strong>
                </div>
              </div>
            </div>

            {/* Addresses List */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="font-bold text-sm md:text-base text-[#5C1318] font-sans">
                Saved Shipping Addresses
              </h4>
              {!user?.addresses || user.addresses.length === 0 ? (
                <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-[#EAD8C0] text-center text-[10px] md:text-xs text-gray-500 space-y-3 font-sans">
                  <p>You haven't saved any delivery addresses yet.</p>
                  <button
                    onClick={openNewAddressModal}
                    className="bg-[#5C1318] text-white font-bold text-[10px] md:text-xs px-3 md:px-4 py-2 rounded-xl font-sans"
                  >
                    + Add New Address
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {user.addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-[#EAD8C0] space-y-2 text-[10px] md:text-xs shadow-2xs"
                    >
                      <div className="flex justify-between items-center font-bold text-[#5C1318]">
                        <span className="flex items-center gap-1.5 font-sans">
                          <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#D96B27]" />{' '}
                          {addr.name}
                        </span>
                      </div>
                      <p className="text-gray-700 font-sans">
                        {addr.line1} {addr.line2}
                      </p>
                      <p className="text-gray-700 font-sans">
                        {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      {addr.phone && (
                        <p className="text-gray-500 text-[10px] md:text-[11px] font-sans">
                          Phone: {addr.phone}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Add Address Modal */}
        {addressModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleAddAddress}
              className="bg-white max-w-md w-full p-5 md:p-6 rounded-2xl md:rounded-3xl space-y-3 md:space-y-4 text-[10px] md:text-xs max-h-[90vh] overflow-y-auto font-sans"
            >
              <h3 className="text-base md:text-lg font-bold text-[#5C1318] font-sans">
                Add Delivery Address
              </h3>

              <div>
                <label className="block font-semibold mb-1 font-sans">Recipient Name *</label>
                <input
                  type="text"
                  required
                  value={addrName}
                  onChange={(e) => setAddrName(e.target.value)}
                  placeholder="e.g. Vineet Pingale"
                  className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 font-sans">
                  Street Address Line 1 *
                </label>
                <input
                  type="text"
                  required
                  value={addrLine1}
                  onChange={(e) => setAddrLine1(e.target.value)}
                  placeholder="House/Flat No., Building Name, Street"
                  className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 font-sans">
                  Address Line 2 (Optional)
                </label>
                <input
                  type="text"
                  value={addrLine2}
                  onChange={(e) => setAddrLine2(e.target.value)}
                  placeholder="Landmark, Area, Sector"
                  className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <div>
                  <label className="block font-semibold mb-1 font-sans">City *</label>
                  <input
                    type="text"
                    required
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    placeholder="e.g. Mumbai"
                    className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 font-sans">State *</label>
                  <input
                    type="text"
                    required
                    value={addrState}
                    onChange={(e) => setAddrState(e.target.value)}
                    placeholder="e.g. Maharashtra"
                    className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <div>
                  <label className="block font-semibold mb-1 font-sans">Pincode *</label>
                  <input
                    type="text"
                    required
                    value={addrPincode}
                    onChange={(e) => setAddrPincode(e.target.value)}
                    placeholder="e.g. 400001"
                    className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 font-sans">Phone Number</label>
                  <input
                    type="tel"
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full border p-2 md:p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setAddressModal(false)}
                  className="px-3 md:px-4 py-2 text-gray-600 font-bold text-[10px] md:text-xs font-sans"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#5C1318] text-white px-4 md:px-5 py-2 rounded-xl font-bold text-[10px] md:text-xs font-sans"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};