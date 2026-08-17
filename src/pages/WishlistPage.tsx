import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { productService } from '../services/productService';
import toast from 'react-hot-toast';

interface WishlistPageProps {
  navigate: (path: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ navigate }) => {
  const { wishlistIds } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlistProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getProducts();
        const filtered = data.filter((p) => wishlistIds.includes(p.id));
        setProducts(filtered);
        
        if (filtered.length === 0 && wishlistIds.length > 0) {
          toast.error("Some saved items are no longer available");
        }
      } catch (err) {
        toast.error("Failed to load your wishlist");
      } finally {
        setLoading(false);
      }
    };
    fetchWishlistProducts();
  }, [wishlistIds]);

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6 md:space-y-8">
      <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6 md:space-y-8">
        
        {/* Header Section */}
        <div className="border-b border-[#EAD8C0] pb-3 sm:pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#5C1318]">Your Saved Saffron Wishlist</h1>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
                Keep track of your favorite Grade-1 Mongra jars and gift boxes.
              </p>
            </div>
            {products.length > 0 && (
              <span className="bg-[#5C1318] text-[#D4AF37] text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 self-start sm:self-center">
                <Heart className="w-3.5 h-3.5 fill-[#D4AF37]" />
                {products.length} {products.length === 1 ? 'Item' : 'Items'}
              </span>
            )}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#EAD8C0] overflow-hidden animate-pulse">
                <div className="aspect-square bg-[#F4F1EC]"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-[#F4F1EC] rounded w-3/4"></div>
                  <div className="h-3 bg-[#F4F1EC] rounded w-1/2"></div>
                  <div className="h-5 bg-[#F4F1EC] rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && products.length === 0 && (
          <div className="bg-white p-8 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FFF5F0] rounded-full flex items-center justify-center mx-auto border border-[#FFD0B8]">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-gray-300" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318]">Your wishlist is currently empty</h3>
            <p className="text-[10px] sm:text-xs text-gray-500 max-w-xs mx-auto">
              Click the heart icon on any product card to save it for later.
            </p>
            <button
              onClick={() => navigate('/collections/all')}
              className="bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-[10px] sm:text-xs px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl inline-flex items-center gap-2 transition shadow-sm"
            >
              Explore Saffron Catalog <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} navigate={navigate} />
            ))}
          </div>
        )}

        {/* Quick Action Buttons - Only show when there are items */}
        {!loading && products.length > 0 && (
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-[#EAD8C0]">
            <button
              onClick={() => navigate('/collections/all')}
              className="bg-[#FAF6F0] border border-[#EAD8C0] text-[#5C1318] font-bold text-[10px] sm:text-xs px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:bg-[#EAD8C0]/40 transition flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D96B27]" />
              Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
};