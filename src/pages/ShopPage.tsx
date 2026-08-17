import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { productService } from '../services/productService';
import { formatPrice } from '../utils/format';
import toast from 'react-hot-toast';

interface ShopPageProps {
  categorySlug?: string;
  navigate: (path: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ categorySlug, navigate }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [sortOption, setSortOption] = useState<string>('newest');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      try {
        const prodData = await productService.getProducts({
          sort: sortOption,
          maxPrice,
          category: categorySlug && categorySlug !== 'all' ? categorySlug : undefined,
        });
        setProducts(prodData);
      } catch (err) {
        toast.error("Failed to load shop catalog");
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, [categorySlug, sortOption, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10 space-y-5 sm:space-y-6 md:space-y-8 bg-[#FAF6F0] min-h-screen">
      
      {/* Catalog Banner Header */}
      <div className="bg-[#5C1318] text-[#FAF6F0] p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 shadow-lg space-y-2">
        <span className="text-[9px] sm:text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
          100% Pure Kashmir Saffron
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          Shop All Saffron Catalog
        </h1>
        <p className="text-[10px] sm:text-xs text-[#EAD8C0] max-w-2xl leading-relaxed">
          Explore our complete range of hand-harvested All-Red Grade 1 Mongra Saffron, glass jars, gift boxes, and value combo packs.
        </p>
      </div>

      {/* Controls Bar: Sort + Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 bg-white p-3 sm:p-4 rounded-2xl border border-[#EAD8C0] shadow-2xs">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={() => setFilterDrawerOpen(!filterDrawerOpen)}
            className="bg-[#FAF6F0] border border-[#EAD8C0] text-[#5C1318] font-bold text-[9px] sm:text-xs px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl hover:bg-[#EAD8C0]/40 transition flex items-center gap-1.5 sm:gap-2"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D96B27]" /> Filters
          </button>

          <span className="text-[9px] sm:text-xs text-gray-500 font-medium">
            Showing <strong className="text-[#5C1318]">{products.length}</strong> products
          </span>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <ArrowUpDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
          <span className="text-[9px] sm:text-xs font-semibold text-gray-600">Sort By:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-[#FAF6F0] border border-[#EAD8C0] text-[9px] sm:text-xs font-semibold text-[#5C1318] rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:border-[#D96B27] max-w-[130px] sm:max-w-none"
          >
            <option value="newest">Featured & Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      {/* Filter Drawer Options */}
      {filterDrawerOpen && (
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAD8C0] space-y-3 sm:space-y-4 shadow-md text-xs">
          <div className="flex items-center justify-between border-b pb-2">
            <h4 className="font-serif font-bold text-[#5C1318] text-sm sm:text-base">Filter Catalog</h4>
            <button
              onClick={() => setFilterDrawerOpen(false)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1 text-[10px] sm:text-xs">
              Max Price Limit: <span className="text-[#D96B27] font-bold">{formatPrice(maxPrice)}</span>
            </label>
            <input
              type="range"
              min={300}
              max={10000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D96B27] h-2"
            />
            <div className="flex justify-between text-[8px] sm:text-[9px] text-gray-400">
              <span>{formatPrice(300)}</span>
              <span>{formatPrice(10000)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              onClick={() => setMaxPrice(10000)}
              className="px-3 py-1.5 text-[10px] sm:text-xs text-gray-600 hover:underline font-medium"
            >
              Reset Price
            </button>
            <button
              onClick={() => setFilterDrawerOpen(false)}
              className="bg-[#5C1318] text-white font-bold text-[10px] sm:text-xs px-4 py-1.5 rounded-lg hover:bg-[#3D1A1F] transition"
            >
              Apply Filter
            </button>
          </div>
        </div>
      )}

      {/* Product Cards Grid */}
      {loading ? (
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
      ) : products.length === 0 ? (
        <div className="text-center py-12 sm:py-16 md:py-20 bg-white rounded-2xl sm:rounded-3xl border border-[#EAD8C0] space-y-3 px-4">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318]">No products match filter</h3>
          <p className="text-[10px] sm:text-xs text-gray-500">Try adjusting your price range.</p>
          <button
            onClick={() => {
              setMaxPrice(10000);
              navigate('/collections/all');
            }}
            className="bg-[#D96B27] hover:bg-[#B84A12] text-white text-[10px] sm:text-xs font-bold px-4 py-2 rounded-xl transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} navigate={navigate} />
          ))}
        </div>
      )}

    </div>
  );
};