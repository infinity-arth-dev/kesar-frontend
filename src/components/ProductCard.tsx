import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product, ProductVariant } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

import { formatPrice, formatAmount } from '../utils/format';

interface ProductCardProps {
  product: Product;
  navigate: (path: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, navigate }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || {
      id: 'default',
      productId: product.id,
      label: 'Standard',
      sku: 'SKU',
      price: product.basePrice,
      compareAtPrice: product.compareAtPrice,
      stock: 50,
    }
  );

  const mainImage = product.images[0]?.url || '/assets/6.webp';

  const currentPrice = selectedVariant.price;
  const comparePrice = selectedVariant.compareAtPrice || product.compareAtPrice;

  const discountPercent =
    comparePrice && comparePrice > currentPrice
      ? Math.round(((comparePrice - currentPrice) / comparePrice) * 100)
      : null;

  const isLiked = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-xl border border-[#E6E2D9] overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col relative">
      

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition ${
          isLiked
            ? 'bg-white/90 text-[#E52E2E] shadow-sm'
            : 'bg-white/80 text-[#5C5852] hover:text-[#E52E2E] hover:bg-white'
        }`}
        title="Save to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#E52E2E] text-[#E52E2E]' : ''}`} />
      </button>

      {/* Product Image Area */}
      <div
        onClick={() => navigate(`/products/${product.slug}`)}
        className="relative aspect-square overflow-hidden bg-[#FDFBF7] cursor-pointer"
      >
        <img
          src={mainImage}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-[#E52E2E] text-white text-xs font-semibold px-4 py-2 rounded-xs flex items-center gap-1.5 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all">
            <Eye className="w-3.5 h-3.5" /> View Details
          </span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[11px] text-[#FF6000] uppercase font-bold tracking-widest">
              {product.categoryName || 'Mongra Saffron'}
            </span>
            <div className="flex items-center gap-1 text-[#FFA000]">
              <Star className="w-3.5 h-3.5 fill-[#FFA000]" />
              <span className="font-bold text-xs text-[#2D2A26]">{product.rating || 4.9}</span>
              <span className="text-[10px] text-[#A09B93]">({product.reviewCount || 120})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => navigate(`/products/${product.slug}`)}
            className="font-medium text-sm text-[#2D2A26] line-clamp-2 hover:text-[#FF6000] transition cursor-pointer leading-snug"
          >
            {product.title}
          </h3>
        </div>

        {/* Variant Selector Dropdown */}
        {product.variants.length > 1 && (
          <div>
            <label className="block text-[10px] font-semibold text-[#5C5852] uppercase tracking-wider mb-1">
              Select Pack Size:
            </label>
            <select
              value={selectedVariant.id}
              onChange={(e) => {
                const found = product.variants.find((v) => v.id === e.target.value);
                if (found) setSelectedVariant(found);
              }}
              className="w-full bg-[#F4F1EC] border border-[#E6E2D9] text-xs text-[#2D2A26] font-medium rounded-xs px-2.5 py-1.5 focus:outline-none focus:border-[#FF6000]"
            >
              {product.variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} — {formatPrice(v.price)}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price & Add to Cart Footer */}
        <div className="pt-2 border-t border-[#E6E2D9] flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-base text-[#2D2A26]">{formatPrice(currentPrice)}</span>
              {comparePrice && (
                <span className="text-xs text-[#A09B93] line-through">{formatPrice(comparePrice)}</span>
              )}
            </div>
            <span className="text-[9px] text-emerald-800 font-semibold block">Taxes Included • Free Ship &gt;{formatPrice(499)}</span>
          </div>

          <button
            onClick={() => addToCart(product, selectedVariant, 1)}
            className="bg-[#E52E2E] hover:bg-[#C62828] text-white text-xs font-semibold px-3.5 py-2 rounded-xs transition shadow-xs flex items-center gap-1.5 shrink-0 uppercase tracking-wider"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>

      </div>
    </div>
  );
};
