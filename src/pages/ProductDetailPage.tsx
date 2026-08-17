import React, { useState, useEffect } from 'react';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, Award, CheckCircle, ArrowRight, Minus, Plus, Sparkles, Share2, Eye } from 'lucide-react';
import { Product, ProductVariant } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ReviewSection } from '../components/ReviewSection';
import { productService } from '../services/productService';
import { formatPrice } from '../utils/format';
import toast from 'react-hot-toast';

interface ProductDetailPageProps {
  slug: string;
  navigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, navigate }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'shipping' | 'return' | 'reviews'>('desc');
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await productService.getProductBySlug(slug);
        if (!data) throw new Error('Product not found');
        setProduct(data);
        setSelectedImage(data.images[0]?.url || '');
        setSelectedVariant(data.variants[0] || null);

        // Fetch related products
        const relData = await productService.getProducts({ category: data.categoryId });
        setRelatedProducts(relData.filter((p) => p.id !== data.id).slice(0, 4));
      } catch (err) {
        toast.error("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-[#5C1318] rounded-full animate-spin mx-auto"></div>
          <p className="text-xs text-gray-500 font-sans">Loading Grade-1 Kashmir Saffron details...</p>
        </div>
      </div>
    );
  }

  if (!product || !selectedVariant) {
    return (
      <div className="min-h-screen bg-[#FAF6F0] py-20 px-4 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Product Not Found</h2>
        <p className="text-xs text-gray-600">The saffron product you're looking for could not be found.</p>
        <button
          onClick={() => navigate('/collections/all')}
          className="bg-[#D96B27] text-white font-bold text-xs px-6 py-3 rounded-xl hover:bg-[#B84A12] transition"
        >
          Return to Saffron Shop
        </button>
      </div>
    );
  }

  const currentPrice = selectedVariant.price;
  const comparePrice = selectedVariant.compareAtPrice || product.compareAtPrice;
  const discountPercent =
    comparePrice && comparePrice > currentPrice
      ? Math.round(((comparePrice - currentPrice) / comparePrice) * 100)
      : null;

  const isLiked = isInWishlist(product.id);

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#FAF6F0] min-h-screen pb-12 sm:pb-16 space-y-10 sm:space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        
        {/* Breadcrumb */}
        <div className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-2 mb-4 sm:mb-6 overflow-x-auto">
          <button onClick={() => navigate('/')} className="hover:underline whitespace-nowrap">Home</button>
          <span className="text-gray-300">/</span>
          <button onClick={() => navigate('/collections/all')} className="hover:underline whitespace-nowrap">Shop</button>
          <span className="text-gray-300">/</span>
          <span className="text-[#5C1318] font-bold truncate">{product.title}</span>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-start bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-md">
          
          {/* Image Gallery Column */}
          <div className="space-y-3 sm:space-y-4">
            <div className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#EAD8C0]">
              <img
                src={selectedImage}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {discountPercent && (
                <span className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#D96B27] text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded-md shadow-xs">
                  SAVE {discountPercent}%
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-3 sm:top-4 right-3 sm:right-4 p-2 sm:p-2.5 rounded-full backdrop-blur-md transition ${
                  isLiked ? 'bg-red-50 text-red-600 shadow-sm' : 'bg-white/80 text-gray-400 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
                {product.images.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.url)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                      selectedImage === img.url ? 'border-[#D96B27]' : 'border-[#EAD8C0] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.alt} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Purchase Column */}
          <div className="space-y-4 sm:space-y-6">
            
            {/* Title & Ratings */}
            <div className="space-y-2 border-b border-[#EAD8C0]/60 pb-3 sm:pb-4">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#B84A12]">
                100% Kashmir Mongra Saffron (Grade 1)
              </span>
              <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#5C1318]">
                {product.title}
              </h1>
              {product.subtitle && (
                <p className="text-[10px] sm:text-xs text-gray-600 italic">{product.subtitle}</p>
              )}

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 text-[10px] sm:text-xs">
                <div className="flex text-[#D96B27]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#D96B27]" />
                  ))}
                </div>
                <span className="font-bold text-gray-900">{product.rating || 4.9}</span>
                <span className="text-gray-400">({product.reviewCount || 120} verified reviews)</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-[#5C1318]">
                  {formatPrice(currentPrice)}
                </span>
                {comparePrice && (
                  <span className="text-sm sm:text-base text-gray-400 line-through">{formatPrice(comparePrice)}</span>
                )}
                {discountPercent && (
                  <span className="text-[10px] sm:text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-md">
                    Save {formatPrice(comparePrice! - currentPrice)} ({discountPercent}% OFF)
                  </span>
                )}
              </div>
              <p className="text-[10px] sm:text-[11px] text-gray-500">Includes all taxes • Free express shipping on orders over {formatPrice(499)}</p>
            </div>

            {/* Low Stock Indicator */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#D96B27]">Only {selectedVariant.stock ?? 93} item(s) left in stock</span>
              </div>
              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#D96B27] h-full rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>

            {/* Quantity Stepper & Add Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center border border-[#EAD8C0] rounded-xl bg-[#FAF6F0] p-1 self-start sm:self-auto">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-gray-600 hover:bg-[#EAD8C0] rounded-lg transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 sm:px-4 font-bold text-sm text-[#5C1318]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-gray-600 hover:bg-[#EAD8C0] rounded-lg transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, selectedVariant, quantity)}
                  className="flex-1 bg-[#80141C] hover:bg-[#5C1318] text-white font-bold text-xs sm:text-sm py-3 sm:py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-xl border transition flex items-center justify-center ${
                    isLiked ? 'border-red-300 bg-red-50 text-red-600' : 'border-gray-200 text-gray-400 hover:text-red-500'
                  }`}
                  title="Add to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full bg-[#80141C] hover:bg-[#5C1318] text-white font-bold text-xs sm:text-sm py-3 sm:py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                Buy It Now
              </button>
            </div>

            {/* Live Viewing Counter */}
            <div className="flex items-center gap-2 text-xs text-gray-700 font-medium py-1">
              <Eye className="w-4 h-4 text-gray-700" />
              <span><strong>5 people</strong> are viewing this right now</span>
            </div>

            {/* Prepaid Discount Banner Box */}
            <div className="bg-[#FFF5F5] border border-[#80141C]/30 rounded-xl p-3 sm:p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-gray-800 font-medium">
                <span className="text-base">🎉</span>
                <span>Get <strong>5% OFF</strong> on all Prepaid Orders!</span>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText('PREPAID5');
                  toast.success('Code PREPAID5 copied to clipboard!');
                }}
                className="bg-[#80141C] text-white text-[11px] font-bold px-3 py-1.5 rounded-md hover:bg-[#5C1318] transition whitespace-nowrap"
              >
                Use Code: PREPAID5
              </button>
            </div>

            {/* Cash on Delivery & Free Shipping Badges */}
            <div className="grid grid-cols-2 gap-4 text-center pt-2">
              <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#FAF6F0] border border-[#EAD8C0]/60 space-y-1">
                <div className="w-8 h-8 rounded-full border border-[#80141C] text-[#80141C] flex items-center justify-center font-bold text-[10px]">
                  COD
                </div>
                <span className="text-xs font-semibold text-gray-800">Cash on Delivery</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#FAF6F0] border border-[#EAD8C0]/60 space-y-1">
                <div className="w-8 h-8 rounded-full border border-[#80141C] text-[#80141C] flex items-center justify-center">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-gray-800">Free Shipping</span>
              </div>
            </div>

            {/* Share Option */}
            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: product.title, url: window.location.href }).catch(() => {});
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    toast.success('Link copied to clipboard!');
                  }
                }}
                className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-900 transition font-medium"
              >
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>

          </div>

        </div>

        {/* Product Information Tabs */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAD8C0] p-4 sm:p-6 lg:p-10 shadow-md space-y-6 sm:space-y-8 mt-8 sm:mt-10">
          
          {/* Tab Navigation Buttons */}
          <div className="flex border-b border-[#EAD8C0] gap-4 sm:gap-8 overflow-x-auto text-xs sm:text-sm font-bold justify-start sm:justify-center">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 border-b-2 transition shrink-0 whitespace-nowrap ${
                activeTab === 'desc'
                  ? 'border-[#5C1318] text-[#5C1318]'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-3 border-b-2 transition shrink-0 whitespace-nowrap ${
                activeTab === 'shipping'
                  ? 'border-[#5C1318] text-[#5C1318]'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              Shipping
            </button>
            <button
              onClick={() => setActiveTab('return')}
              className={`pb-3 border-b-2 transition shrink-0 whitespace-nowrap ${
                activeTab === 'return'
                  ? 'border-[#5C1318] text-[#5C1318]'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              Return
            </button>
          </div>

          {/* Tab Content Panels */}
          {activeTab === 'desc' && (
            <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
              <div className="whitespace-pre-line text-xs sm:text-sm leading-relaxed">
                {product.description}
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 max-w-3xl mx-auto leading-relaxed">
              <div className="whitespace-pre-line">
                {product.shippingInfo || 'Your order will be dispatched within 3 working days from the date of receipt. Delivery within India is expected within a maximum of 14 days from the date of dispatch. For international orders, delivery may take up to 30 days due to potential delays at customs or during transit.'}
              </div>
            </div>
          )}

          {activeTab === 'return' && (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {product.returnInfo ? (
                <div className="whitespace-pre-line">{product.returnInfo}</div>
              ) : (
                <>
                  <p>
                    <strong className="text-[#5C1318]">Cancellation Policy:</strong> You may cancel your order anytime before the product is shipped. If order is shipped already but not delivered then you may cancel the order and you will be given a complete refund. The Courier / payment Gateway cost to be borne by customer if cancelled after shipping. The refund will be processed immediately upon cancellation. A maximum timeframe of 24 working hours is applicable. After which the payment gateway processing time is applicable.
                  </p>
                  <p>
                    <strong className="text-[#5C1318]">Return Eligibility:</strong> The Goods must be in the original packaging and unopened and sent back to the company head office. An email is sent within 2 days from the receipt of the goods along with appropriate images showing the damage or defect in pack. After opening the parcel, if product is found damaged - Pics of the damaged product may be required. If any product under any FREE scheme is given has to be returned back with the product purchased.
                  </p>
                  <p>
                    <strong className="text-[#5C1318]">Refunds:</strong> If order is shipped already but not delivered then you may cancel the order and you will be given a complete refund. Quality issue - Pics/small video of the product will be required. Late delivery - Above than shipping time declared in shipping policy. Customer needs to send a mail at <a href="mailto:orders@maakesar.com" className="text-[#D96B27] underline">orders@maakesar.com</a> stating the reason that they are requesting a refund.
                  </p>
                </>
              )}
            </div>
          )}

        </div>

        {/* Dedicated Standalone Customer Reviews Section */}
        <ReviewSection productId={product.id} productTitle={product.title} />

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="space-y-4 sm:space-y-6 pt-4 sm:pt-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#5C1318]">You May Also Like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => navigate(`/products/${p.slug}`)}
                  className="bg-white p-3 sm:p-4 rounded-2xl border border-[#EAD8C0] cursor-pointer hover:border-[#D96B27] transition shadow-2xs space-y-2 sm:space-y-3"
                >
                  <div className="w-full aspect-square bg-[#FAF6F0] rounded-xl overflow-hidden flex items-center justify-center p-2">
                    <img src={p.images[0]?.url} alt={p.title} referrerPolicy="no-referrer" className="w-full h-full object-contain hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="font-serif font-bold text-[10px] sm:text-xs text-[#5C1318] truncate">{p.title}</h4>
                  <p className="font-bold text-[10px] sm:text-xs text-[#D96B27]">Starting at {formatPrice(p.basePrice)}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Floating Bottom Quick Buy Bar */}
      <div className="fixed bottom-4 right-4 z-40 bg-white border border-gray-200 shadow-2xl rounded-xl p-3 flex items-center gap-3 transition-all animate-fade-in max-w-sm sm:max-w-md">
        <img
          src={selectedImage}
          alt={product.title}
          className="w-12 h-12 object-cover rounded-lg border border-gray-100 shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-gray-900 truncate">{product.title}</h4>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xs font-bold text-[#80141C]">{formatPrice(currentPrice)}</span>
            {discountPercent && (
              <span className="text-[10px] bg-[#80141C] text-white px-1.5 py-0.5 rounded font-bold">
                {discountPercent}% Off
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center border border-gray-200 rounded-md bg-gray-50 text-xs">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-2 py-1 text-gray-600 hover:bg-gray-200 rounded-l">-</button>
            <span className="px-2 font-bold">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-200 rounded-r">+</button>
          </div>
          <button
            onClick={() => addToCart(product, selectedVariant, quantity)}
            className="bg-[#80141C] hover:bg-[#5C1318] text-white p-2 rounded-lg transition"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};