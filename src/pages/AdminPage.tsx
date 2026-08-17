import React, { useState, useEffect } from 'react';
import { Package, ShoppingBag, Tag, MessageSquare, FileText, Plus, Edit, Trash2, CheckCircle, Shield, X, ArrowLeft, LogOut, UploadCloud, Loader2, Users, Search, MapPin, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Product, ProductVariant, Order, Coupon, Review, User } from '../types';
import { Logo } from '../components/Logo';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import { couponService } from '../services/couponService';
import { adminService } from '../services/adminService';
import { contactService, ContactMessage } from '../services/contactService';
import { uploadToCloudinary } from '../services/cloudinary';
import { formatPrice } from '../utils/format';
import toast from 'react-hot-toast';

interface AdminPageProps {
  navigate: (path: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ navigate }) => {
  const { user, isAdmin, login, logout } = useAuth();
  const [activeTab, setActiveTabState] = useState<'products' | 'orders' | 'coupons' | 'reviews' | 'customers' | 'enquiries'>(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTab = params.get('tab');
    const validTabs = ['products', 'orders', 'coupons', 'reviews', 'customers', 'enquiries'];
    if (urlTab && validTabs.includes(urlTab)) {
      return urlTab as any;
    }
    const savedTab = localStorage.getItem('mk_admin_active_tab');
    if (savedTab && validTabs.includes(savedTab)) {
      return savedTab as any;
    }
    return 'products';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const setActiveTab = (tab: 'products' | 'orders' | 'coupons' | 'reviews' | 'customers' | 'enquiries') => {
    setActiveTabState(tab);
    localStorage.setItem('mk_admin_active_tab', tab);
    const newUrl = tab === 'products' ? '/admin' : `/admin?tab=${tab}`;
    window.history.replaceState({}, '', newUrl);
    setMobileMenuOpen(false);
  };

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [customers, setCustomers] = useState<User[]>([]);
  const [enquiries, setEnquiries] = useState<ContactMessage[]>([]);
  const [searchCustomer, setSearchCustomer] = useState('');
  const [loading, setLoading] = useState(true);

  // Filter out admin users from customer directory
  const registeredCustomers = customers.filter((u) => u.role !== 'ADMIN');

  // New Coupon Form Modal
  const [couponModal, setCouponModal] = useState(false);
  const [cCode, setCCode] = useState('');
  const [cType, setCType] = useState<'PERCENTAGE' | 'FIXED'>('PERCENTAGE');
  const [cValue, setCValue] = useState(10);
  const [cMin, setCMin] = useState(500);

  // Product Modal State
  const [productModal, setProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [pTitle, setPTitle] = useState('');
  const [pSubtitle, setPSubtitle] = useState('');
  const [pPrice, setPPrice] = useState<number>(390);
  const [pCompareAtPrice, setPCompareAtPrice] = useState<number>(0);
  const [pCategoryName, setPCategoryName] = useState<string>('Bestsellers');
  const [pWeightGrams, setPWeightGrams] = useState<number>(1);
  const [pIsBestSeller, setPIsBestSeller] = useState<boolean>(false);
  const [pDesc, setPDesc] = useState('');
  const [pImage, setPImage] = useState('/assets/6.webp');
  const [pShipping, setPShipping] = useState('');
  const [pReturn, setPReturn] = useState('');
  const [pExistingVariants, setPExistingVariants] = useState<ProductVariant[]>([]);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [pData, oData, cData, rData, uData, eData] = await Promise.all([
        productService.getProducts(),
        orderService.getAllOrders(),
        couponService.getCoupons(),
        adminService.getReviews(),
        adminService.getCustomers(),
        contactService.getContactMessages(),
      ]);
      setProducts(pData);
      setOrders(oData);
      setCoupons(cData);
      setReviews(rData);
      setCustomers(uData);
      setEnquiries(eData);
    } catch (err) {
      toast.error("Failed to fetch admin data");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await orderService.updateOrderStatus(orderId, status as any);
      toast.success("Order status updated successfully");
      fetchAdminData();
    } catch (err) {
      toast.error("Failed to update order status");
    }
  };

  const handleToggleEnquiryStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'READ' ? 'UNREAD' : 'READ';
    try {
      await contactService.updateContactMessageStatus(id, newStatus);
      toast.success(`Enquiry marked as ${newStatus === 'READ' ? 'read' : 'unread'}`);
      fetchAdminData();
    } catch (err) {
      toast.error("Failed to update enquiry status");
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    try {
      setEnquiries((prev) => prev.filter((m) => m.id !== id));
      toast.success("Enquiry deleted successfully");
    } catch (err) {
      toast.error("Failed to delete enquiry");
    }
  };

  const openNewProductModal = () => {
    setEditingProductId(null);
    setPTitle('');
    setPSubtitle('');
    setPPrice(390);
    setPCompareAtPrice(0);
    setPCategoryName('Bestsellers');
    setPWeightGrams(1);
    setPIsBestSeller(false);
    setPDesc('');
    setPImage('/assets/6.webp');
    setPShipping('');
    setPReturn('');
    setPExistingVariants([]);
    setProductModal(true);
  };

  const openEditProductModal = (product: Product) => {
    setEditingProductId(product.id);
    setPTitle(product.title || '');
    setPSubtitle(product.subtitle || '');
    setPPrice(product.basePrice || 0);
    setPCompareAtPrice(product.compareAtPrice || 0);
    setPCategoryName(product.categoryName || 'Bestsellers');
    setPWeightGrams(product.weightGrams || 1);
    setPIsBestSeller(!!product.isBestSeller);
    setPDesc(product.description || '');
    setPImage(product.images[0]?.url || '/assets/6.webp');
    setPShipping(product.shippingInfo || '');
    setPReturn(product.returnInfo || '');
    setPExistingVariants(product.variants || []);
    setProductModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle) return;
    setSaving(true);

    const updatedVariants: ProductVariant[] = editingProductId && pExistingVariants.length > 0
      ? pExistingVariants.map((v) => ({
          ...v,
          price: Number(pPrice),
          compareAtPrice: pCompareAtPrice ? Number(pCompareAtPrice) : undefined,
          label: v.label,
        }))
      : [
          {
            id: `v-${Date.now()}`,
            productId: editingProductId || `prod-${Date.now()}`,
            label: `${pWeightGrams}g Pack`,
            price: Number(pPrice),
            compareAtPrice: pCompareAtPrice ? Number(pCompareAtPrice) : undefined,
            stock: 50,
            sku: `MK-${pWeightGrams}G-${Date.now()}`,
          },
        ];

    const payload = {
      title: pTitle,
      subtitle: pSubtitle,
      slug: pTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: pDesc,
      basePrice: Number(pPrice),
      compareAtPrice: pCompareAtPrice ? Number(pCompareAtPrice) : undefined,
      categoryName: pCategoryName,
      weightGrams: Number(pWeightGrams),
      isBestSeller: pIsBestSeller,
      images: [{ id: editingProductId ? 'img-1' : `img-${Date.now()}`, url: pImage, alt: pTitle, position: 0 }],
      shippingInfo: pShipping || undefined,
      returnInfo: pReturn || undefined,
      variants: updatedVariants,
    };

    try {
      if (editingProductId) {
        await productService.updateProduct(editingProductId, payload);
        toast.success("Product updated successfully");
      } else {
        await productService.createProduct(payload);
        toast.success("Product created successfully");
      }
      setProductModal(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      fetchAdminData();
    } catch (err) {
      toast.error("Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      await productService.deleteProduct(productId);
      toast.success("Product deleted successfully");
      fetchAdminData();
    } catch (err) {
      toast.error("Failed to delete product");
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cCode) return;
    try {
      await couponService.createCoupon({
        code: cCode,
        type: cType,
        value: cValue,
        minOrderValue: cMin,
      });
      toast.success("Coupon created successfully");
      setCouponModal(false);
      setCCode('');
      setCValue(10);
      setCMin(500);
      fetchAdminData();
    } catch (err) {
      toast.error("Failed to create coupon");
    }
  };

  const handleDeleteCoupon = async (couponId: string) => {
    try {
      await couponService.deleteCoupon(couponId);
      toast.success("Coupon deleted successfully");
      fetchAdminData();
    } catch (err) {
      toast.error("Failed to delete coupon");
    }
  };

  useEffect(() => {
    if (!isAdmin) {
      navigate('/account/login');
    }
  }, [isAdmin, navigate]);

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen flex flex-col md:flex-row font-sans">
      {/* Mobile Menu Toggle Button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="bg-[#5C1318] text-white p-3 rounded-xl shadow-lg hover:bg-[#3D1A1F] transition"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Left Sidebar Navigation */}
      <aside className={`fixed md:relative inset-y-0 left-0 z-40 w-64 lg:w-72 bg-[#FDFBF7] text-[#2D2A26] flex flex-col justify-between p-6 border-r border-[#EAD8C0] shadow-sm shrink-0 transition-transform duration-300 ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="space-y-8">
          {/* Top Logo Section */}
          <div className="space-y-3 pb-6 border-b border-[#EAD8C0] text-center flex flex-col items-center">
            <Logo size="md" variant="header" onClick={() => navigate('/admin')} />
            <div className="inline-block bg-[#5C1318]/10 border border-[#5C1318]/20 text-[#5C1318] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full font-sans">
              Merchant Backoffice
            </div>
          </div>

          {/* Navigation items */}
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs transition font-sans ${
                activeTab === 'products'
                  ? 'bg-[#5C1318] text-white shadow-md'
                  : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
              }`}
            >
              <Package className="w-4.5 h-4.5" />
              <span>Products</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs transition font-sans ${
                activeTab === 'orders'
                  ? 'bg-[#5C1318] text-white shadow-md'
                  : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
              }`}
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <span>Customer Orders</span>
            </button>

            <button
              onClick={() => setActiveTab('coupons')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs transition font-sans ${
                activeTab === 'coupons'
                  ? 'bg-[#5C1318] text-white shadow-md'
                  : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
              }`}
            >
              <Tag className="w-4.5 h-4.5" />
              <span>Discount Coupons</span>
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs transition font-sans ${
                activeTab === 'reviews'
                  ? 'bg-[#5C1318] text-white shadow-md'
                  : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
              }`}
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Reviews</span>
            </button>

            <button
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs transition font-sans ${
                activeTab === 'customers'
                  ? 'bg-[#5C1318] text-white shadow-md'
                  : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
              }`}
            >
              <Users className="w-4.5 h-4.5" />
              <span>Customers</span>
            </button>

            <button
              onClick={() => setActiveTab('enquiries')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs transition font-sans ${
                activeTab === 'enquiries'
                  ? 'bg-[#5C1318] text-white shadow-md'
                  : 'text-[#5C1318] hover:bg-[#FAF6F0] hover:text-[#D96B27]'
              }`}
            >
              <FileText className="w-4.5 h-4.5" />
              <span>Enquiries</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-[#EAD8C0] space-y-3 mt-8">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold py-2.5 px-4 rounded-xl transition font-sans"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6 sm:space-y-8 overflow-y-auto font-sans mt-14 md:mt-0">
        
        {/* Header Banner */}
        <div className="bg-[#5C1318] text-white p-4 sm:p-6 rounded-2xl border border-[#D4AF37]/30 shadow-xl">
          <div>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] font-sans">
              Admin Management Workspace
            </span>
            <h1 className="text-base sm:text-lg font-bold font-sans">
              {activeTab === 'products' && 'Saffron Product Catalog'}
              {activeTab === 'orders' && 'Customer Orders & Fulfillment'}
              {activeTab === 'coupons' && 'Promotions & Discount Coupons'}
              {activeTab === 'reviews' && 'Customer Reviews & Photo Management'}
              {activeTab === 'customers' && 'Customer Directory'}
              {activeTab === 'enquiries' && 'Customer Enquiries & Messages'}
            </h1>
          </div>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h3 className="text-lg font-bold text-[#5C1318] font-sans">Saffron Product Catalog</h3>
              <button
                onClick={openNewProductModal}
                className="bg-[#D96B27] hover:bg-[#b5551b] text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-sm font-sans w-full sm:w-auto justify-center"
              >
                <Plus className="w-4 h-4" /> Add New Product
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-[#EAD8C0] overflow-hidden shadow-2xs">
              <div className="divide-y divide-gray-100 text-xs">
                {products.map((p) => (
                  <div key={p.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={p.images[0]?.url || '/assets/6.webp'}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-xl border border-gray-200"
                      />
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-[#5C1318] text-sm font-sans">{p.title}</h4>
                          {p.isBestSeller && (
                            <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wide font-sans">
                              ⭐ Bestseller
                            </span>
                          )}
                        </div>
                        {p.subtitle && <p className="text-gray-500 text-[11px] line-clamp-1 font-sans">{p.subtitle}</p>}
                        <p className="text-gray-500 text-[10px] sm:text-[11px] pt-1 font-sans">
                          Base Price: <strong className="text-gray-900 font-sans">{formatPrice(p.basePrice)}</strong>
                          {p.compareAtPrice ? <span className="line-through text-gray-400 ml-1.5 font-sans">{formatPrice(p.compareAtPrice)}</span> : ''}
                          <span className="hidden sm:inline mx-2 text-gray-300">•</span>
                          <span className="block sm:inline">Category: <span className="font-semibold text-gray-700 font-sans">{p.categoryName || 'Bestsellers'}</span></span>
                          <span className="hidden sm:inline mx-2 text-gray-300">•</span>
                          <span className="block sm:inline">Weight: <span className="font-semibold text-gray-700 font-sans">{p.weightGrams || 1}g</span></span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-center w-full sm:w-auto">
                      <button
                        onClick={() => openEditProductModal(p)}
                        className="flex-1 sm:flex-none bg-[#FAF6F0] hover:bg-[#5C1318] hover:text-white text-[#5C1318] border border-[#EAD8C0] font-bold px-3.5 py-2 rounded-xl flex items-center justify-center gap-1.5 transition text-xs font-sans"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="flex-1 sm:flex-none bg-red-50 hover:bg-red-600 hover:text-white text-red-600 border border-red-200 font-bold px-3.5 py-2 rounded-xl flex items-center justify-center gap-1.5 transition text-xs font-sans"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#5C1318] font-sans">Customer Orders & Fulfillment</h3>
            <div className="bg-white rounded-2xl border border-[#EAD8C0] overflow-hidden shadow-2xs">
              <div className="divide-y divide-gray-100 text-xs">
                {orders.map((o) => (
                  <div key={o.id} className="p-4 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="font-bold text-[#5C1318] font-sans text-sm">Order #{o.orderNumber} ({o.customerName})</span>
                      <div className="flex items-center gap-2">
                        <select
                          value={o.status}
                          onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          className="bg-[#FAF6F0] border border-[#EAD8C0] text-[11px] font-bold p-1.5 rounded-lg font-sans w-full sm:w-auto"
                        >
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </div>
                    </div>
                    <p className="text-gray-600 text-[11px] font-sans">
                      Total: <strong className="text-gray-900 font-sans">{formatPrice(o.total)}</strong> • Address: {o.shippingAddress.city}, {o.shippingAddress.state}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Coupons Tab */}
        {activeTab === 'coupons' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h3 className="text-lg font-bold text-[#5C1318] font-sans">Discount Promo Codes</h3>
              <button
                onClick={() => setCouponModal(true)}
                className="bg-[#D96B27] text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 font-sans w-full sm:w-auto justify-center"
              >
                <Plus className="w-4 h-4" /> Create Coupon
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {coupons.map((c) => (
                <div key={c.id} className="bg-white p-4 rounded-2xl border border-[#EAD8C0] space-y-1 shadow-2xs relative group">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[#5C1318] text-sm bg-[#FAF6F0] px-2 py-1 rounded-md border border-[#D4AF37]/40">
                      {c.code}
                    </span>
                    <button
                      onClick={() => handleDeleteCoupon(c.id)}
                      title="Delete Coupon"
                      className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-600 pt-2 font-sans">
                    Discount: {c.type === 'PERCENT' || (c as any).discountType === 'PERCENTAGE'
                      ? `${c.value ?? (c as any).discountValue}% OFF`
                      : `${formatPrice(c.value ?? (c as any).discountValue)} OFF`}
                  </p>
                  <p className="text-gray-400 text-[10px] font-sans">Min Subtotal: {formatPrice(c.minOrderValue ?? (c as any).minSubtotal ?? 0)}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#5C1318] font-sans">Customer Reviews Moderation</h3>
            <div className="space-y-3">
              {reviews.map((r) => (
                <div key={r.id} className="bg-white p-4 rounded-2xl border border-[#EAD8C0] space-y-1 text-xs">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <span className="font-bold text-[#5C1318] font-sans">{r.authorName} ({r.rating} ★)</span>
                    <span className="text-[10px] text-gray-400 font-sans">{new Date(r.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h5 className="font-bold text-gray-900 font-sans">{r.title}</h5>
                  <p className="text-gray-700 font-sans">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Customers Management */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#5C1318] flex items-center gap-2 font-sans">
                  <Users className="w-5 h-5 text-[#D96B27]" /> Customer Directory
                </h3>
                <p className="text-xs text-gray-600 font-sans">
                  Registered customer profiles & saved delivery addresses ({registeredCustomers.length} total users)
                </p>
              </div>

              {/* Search Customer Filter */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchCustomer}
                  onChange={(e) => setSearchCustomer(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-[#EAD8C0] rounded-xl bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#5C1318] font-sans"
                />
              </div>
            </div>

            {/* Customers List Table */}
            <div className="bg-white rounded-3xl border border-[#EAD8C0] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-[#FAF6F0] border-b border-[#EAD8C0] text-[#5C1318] font-bold">
                      <th className="p-3 sm:p-4 font-sans">Customer</th>
                      <th className="p-3 sm:p-4 font-sans hidden sm:table-cell">Email</th>
                      <th className="p-3 sm:p-4 font-sans hidden md:table-cell">Phone</th>
                      <th className="p-3 sm:p-4 font-sans hidden lg:table-cell">Registered</th>
                      <th className="p-3 sm:p-4 font-sans">Addresses</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {registeredCustomers
                      .filter(
                        (u) =>
                          u.name.toLowerCase().includes(searchCustomer.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchCustomer.toLowerCase())
                      )
                      .map((cust) => (
                        <tr key={cust.id} className="hover:bg-[#FAF6F0]/50 transition">
                          <td className="p-3 sm:p-4">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#5C1318] text-[#D4AF37] font-bold flex items-center justify-center text-xs shrink-0 font-sans">
                                {cust.name?.charAt(0).toUpperCase() || 'U'}
                              </div>
                              <div>
                                <span className="font-bold text-gray-900 block font-sans text-xs sm:text-sm">{cust.name}</span>
                                <span className="text-[9px] sm:text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-bold uppercase border font-sans">
                                  {cust.role}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 sm:p-4 font-mono text-gray-700 hidden sm:table-cell">{cust.email}</td>
                          <td className="p-3 sm:p-4 font-medium text-gray-800 font-sans hidden md:table-cell">{cust.phone || 'Not provided'}</td>
                          <td className="p-3 sm:p-4 text-gray-500 font-sans hidden lg:table-cell">
                            {cust.createdAt ? new Date(cust.createdAt).toLocaleDateString() : 'N/A'}
                          </td>
                          <td className="p-3 sm:p-4">
                            <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold bg-[#FAF6F0] text-[#5C1318] border border-[#EAD8C0] px-2 sm:px-3 py-1 rounded-full font-sans">
                              <MapPin className="w-3 h-3 text-[#D96B27]" />
                              {cust.addresses?.length || 0}
                            </span>
                          </td>
                        </tr>
                      ))}
                    {customers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-gray-500 font-sans">
                          No registered customers found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Enquiries Management */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#5C1318] flex items-center gap-2 font-sans">
                <FileText className="w-5 h-5 text-[#D96B27]" /> Customer Enquiries
              </h3>
              <p className="text-xs text-gray-600 font-sans">
                Messages submitted via the website Contact Us page ({enquiries.length} total messages)
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#EAD8C0] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#FAF6F0] border-b border-[#EAD8C0] text-[#5C1318] font-bold">
                      <th className="p-3 sm:p-4 font-sans">Status</th>
                      <th className="p-3 sm:p-4 font-sans">Name</th>
                      <th className="p-3 sm:p-4 font-sans hidden sm:table-cell">Email</th>
                      <th className="p-3 sm:p-4 font-sans hidden md:table-cell">Phone</th>
                      <th className="p-3 sm:p-4 font-sans">Message</th>
                      <th className="p-3 sm:p-4 font-sans hidden lg:table-cell">Date</th>
                      <th className="p-3 sm:p-4 font-sans text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {enquiries.map((msg) => (
                      <tr key={msg.id} className={`hover:bg-[#FAF6F0]/50 transition ${msg.status === 'READ' ? 'bg-gray-50/50' : ''}`}>
                        <td className="p-3 sm:p-4">
                          {msg.status === 'READ' ? (
                            <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full font-sans">
                              <CheckCircle className="w-3 h-3 text-green-600" /> Contacted
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full font-sans">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="p-3 sm:p-4 font-bold text-gray-900 font-sans">{msg.name}</td>
                        <td className="p-3 sm:p-4 font-mono text-gray-700 hidden sm:table-cell">{msg.email}</td>
                        <td className="p-3 sm:p-4 text-gray-800 font-sans hidden md:table-cell">{msg.phone || 'N/A'}</td>
                        <td className="p-3 sm:p-4 text-gray-700 font-sans max-w-xs break-words">
                          <span className="line-clamp-2 sm:line-clamp-3">{msg.message}</span>
                        </td>
                        <td className="p-3 sm:p-4 text-gray-500 font-sans whitespace-nowrap hidden lg:table-cell">
                          {new Date(msg.createdAt).toLocaleString()}
                        </td>
                        <td className="p-3 sm:p-4">
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                            <button
                              onClick={() => handleToggleEnquiryStatus(msg.id, msg.status || 'UNREAD')}
                              title={msg.status === 'READ' ? 'Mark as Pending' : 'Mark as Contacted'}
                              className={`p-1.5 rounded-lg border font-bold text-[9px] sm:text-xs flex items-center gap-1 transition w-full sm:w-auto justify-center ${
                                msg.status === 'READ'
                                  ? 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-gray-300'
                                  : 'bg-green-50 text-green-700 hover:bg-green-600 hover:text-white border-green-200'
                              }`}
                            >
                              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="font-sans">
                                {msg.status === 'READ' ? 'Reopen' : 'Contacted'}
                              </span>
                            </button>

                            <button
                              onClick={() => handleDeleteEnquiry(msg.id)}
                              title="Close / Delete Enquiry"
                              className="p-1.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 rounded-lg transition font-sans w-full sm:w-auto flex items-center justify-center"
                            >
                              <X className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {enquiries.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-gray-500 font-sans">
                          No enquiries received yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Create Coupon Modal */}
        {couponModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <form onSubmit={handleCreateCoupon} className="bg-white max-w-sm w-full p-4 sm:p-6 rounded-2xl space-y-4 text-xs font-sans max-h-[90vh] overflow-y-auto">
              <h3 className="text-lg font-bold text-[#5C1318] font-sans">Create Discount Promo Code</h3>

              <div>
                <label className="block font-semibold mb-1 font-sans">Coupon Code (e.g. FESTIVE20)</label>
                <input
                  type="text"
                  required
                  value={cCode}
                  onChange={(e) => setCCode(e.target.value.toUpperCase())}
                  className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 font-sans">Discount Type</label>
                <select
                  value={cType}
                  onChange={(e) => setCType(e.target.value as any)}
                  className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                >
                  <option value="PERCENTAGE">Percentage (%)</option>
                  <option value="FIXED">Flat Amount (₹)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1 font-sans">Discount Value</label>
                <input
                  type="number"
                  required
                  value={cValue}
                  onChange={(e) => setCValue(Number(e.target.value))}
                  className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 font-sans">Min Order Value (₹)</label>
                <input
                  type="number"
                  required
                  value={cMin}
                  onChange={(e) => setCMin(Number(e.target.value))}
                  className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] font-sans"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCouponModal(false)} className="px-3 py-1.5 text-gray-600 font-sans border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  Cancel
                </button>
                <button type="submit" className="bg-[#D96B27] text-white px-4 py-1.5 rounded-lg font-bold font-sans hover:bg-[#b5551b] transition">
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Product Add / Edit Modal */}
        {productModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <form onSubmit={handleSaveProduct} className="bg-white max-w-xl w-full p-4 sm:p-6 rounded-3xl space-y-4 text-xs my-8 max-h-[90vh] overflow-y-auto font-sans">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="text-base sm:text-lg font-bold text-[#5C1318] font-sans">
                  {editingProductId ? 'Edit Product Details' : 'Add New Product'}
                </h3>
                <button type="button" onClick={() => setProductModal(false)} className="p-1 hover:bg-gray-100 rounded-full">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1 font-sans">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={pTitle}
                    onChange={(e) => setPTitle(e.target.value)}
                    placeholder="e.g. Maa Kesar – Pure Kashmiri Mongra Saffron (1g)"
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs font-semibold font-sans"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1 font-sans">Subtitle / Tagline</label>
                  <input
                    type="text"
                    value={pSubtitle}
                    onChange={(e) => setPSubtitle(e.target.value)}
                    placeholder="e.g. Homegrown Saffron • 100% Pure and Authentic"
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs font-sans"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 font-sans">Base Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(Number(e.target.value))}
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs font-sans"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 font-sans">Compare At Price (₹)</label>
                  <input
                    type="number"
                    value={pCompareAtPrice}
                    onChange={(e) => setPCompareAtPrice(Number(e.target.value))}
                    placeholder="Original price before discount"
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs font-sans"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 font-sans">Category</label>
                  <select
                    value={pCategoryName}
                    onChange={(e) => setPCategoryName(e.target.value)}
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs font-sans"
                  >
                    <option value="Bestsellers">Bestsellers</option>
                    <option value="Pure Saffron">Pure Saffron</option>
                    <option value="Bulk Value Packs">Bulk Value Packs</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1 font-sans">Weight (Grams)</label>
                  <input
                    type="number"
                    value={pWeightGrams}
                    onChange={(e) => setPWeightGrams(Number(e.target.value))}
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs font-sans"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="block font-semibold font-sans">Product Image *</label>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="relative w-16 h-16 shrink-0">
                      {pImage ? (
                        <img
                          src={pImage}
                          alt="Preview"
                          className="w-16 h-16 object-cover rounded-xl border border-gray-300"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-xl border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-gray-400">
                          <UploadCloud className="w-6 h-6" />
                        </div>
                      )}
                      {uploadingImage && (
                        <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center text-white">
                          <Loader2 className="w-5 h-5 animate-spin" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-1.5 w-full">
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingImage}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setUploadingImage(true);
                            setImageError(null);
                            try {
                              const secureUrl = await uploadToCloudinary(file);
                              setPImage(secureUrl);
                              toast.success("Image uploaded successfully");
                            } catch (err: any) {
                              toast.error(err.message || 'Failed to upload image to Cloudinary');
                              setImageError(err.message || 'Failed to upload image to Cloudinary');
                            } finally {
                              setUploadingImage(false);
                            }
                          }
                        }}
                        className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#5C1318] file:text-white hover:file:bg-[#8B0000] cursor-pointer disabled:opacity-50 font-sans"
                      />
                      {uploadingImage && (
                        <p className="text-[11px] font-medium text-[#D96B27] flex items-center gap-1.5 font-sans">
                          <Loader2 className="w-3 h-3 animate-spin" /> Uploading to Cloudinary...
                        </p>
                      )}
                      {imageError && (
                        <p className="text-[11px] font-medium text-red-600 font-sans">
                          ⚠️ {imageError}
                        </p>
                      )}
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider text-center font-sans">OR ENTER IMAGE URL</div>
                      <input
                        type="text"
                        required
                        value={pImage}
                        onChange={(e) => setPImage(e.target.value)}
                        placeholder="e.g. https://res.cloudinary.com/drbmtff0a/... or /assets/6.webp"
                        className="w-full border p-2 rounded-xl bg-[#FAF6F0] text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1 font-sans">Product Description *</label>
                  <textarea
                    rows={5}
                    required
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    placeholder="Write detailed product features, usage, and purity details..."
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs leading-relaxed font-sans"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1 font-sans">Shipping Policy (optional)</label>
                  <textarea
                    rows={3}
                    value={pShipping}
                    onChange={(e) => setPShipping(e.target.value)}
                    placeholder="Describe dispatch & delivery timelines. Leave blank to use the global default."
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs leading-relaxed font-sans"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1 font-sans">Return & Refund Policy (optional)</label>
                  <textarea
                    rows={3}
                    value={pReturn}
                    onChange={(e) => setPReturn(e.target.value)}
                    placeholder="Describe cancellation, return eligibility, and refund rules. Leave blank to use the global default."
                    className="w-full border p-2.5 rounded-xl bg-[#FAF6F0] text-xs leading-relaxed font-sans"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="isBestsellerCheck"
                    checked={pIsBestSeller}
                    onChange={(e) => setPIsBestSeller(e.target.checked)}
                    className="w-4 h-4 accent-[#5C1318] rounded"
                  />
                  <label htmlFor="isBestsellerCheck" className="font-semibold cursor-pointer text-xs font-sans">
                    Mark as Featured Bestseller
                  </label>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setProductModal(false)}
                  className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl font-sans border border-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#5C1318] hover:bg-[#8B0000] text-white px-6 py-2.5 rounded-xl font-bold transition shadow-md font-sans disabled:opacity-50"
                >
                  {saving ? 'Saving...' : (editingProductId ? 'Update Product' : 'Save New Product')}
                </button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  );
};