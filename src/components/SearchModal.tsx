import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { productService } from '../services/productService';
import { formatPrice } from '../utils/format';
import toast from 'react-hot-toast';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  navigate: (path: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, navigate }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const quickTags = ['1g Mongra', '5g Glass Jar', 'Wooden Gift Box', 'Combo Pack', '10g Royal'];

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await productService.getProducts({ search: query });
        setResults(data);
      } catch (err) {
        toast.error('Search error');
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-start justify-center pt-16 px-4">
      <div className="bg-[#FAF6F0] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAD8C0] overflow-hidden">
        
        {/* Search Header */}
        <div className="p-4 border-b border-[#EAD8C0] bg-white flex items-center gap-3">
          <Search className="w-5 h-5 text-[#5C1318]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pure saffron, gift boxes, 1g packs, 5g jars..."
            className="flex-1 text-sm bg-transparent border-none focus:outline-none text-gray-900 font-medium placeholder-gray-400"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold text-[#5C1318] bg-[#EAD8C0]/50 hover:bg-[#EAD8C0] px-3 py-1.5 rounded-lg transition"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="p-4 bg-[#EAD8C0]/20 border-b border-[#EAD8C0]/40 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[#5C1318] font-semibold flex items-center gap-1 shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[#D96B27]" /> Popular:
          </span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="bg-white hover:bg-[#D96B27] hover:text-white text-gray-700 font-medium px-2.5 py-1 rounded-full border border-[#EAD8C0] transition shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results */}
        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-3">
          {loading && (
            <div className="text-center py-8 text-xs text-gray-500">
              Searching Kashmir Mongra catalog...
            </div>
          )}

          {!loading && query && results.length === 0 && (
            <div className="text-center py-8 text-gray-500 text-xs">
              No products found matching "{query}". Try searching "1g", "Gift Box", or "Mongra".
            </div>
          )}

          {!loading &&
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onClose();
                  navigate(`/products/${product.slug}`);
                }}
                className="flex items-center gap-4 bg-white p-3 rounded-xl border border-[#EAD8C0]/60 hover:border-[#D96B27] transition cursor-pointer shadow-2xs group"
              >
                <img
                  src={product.images[0]?.url || ''}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 object-cover rounded-lg border border-gray-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D96B27]">
                    {product.categoryName || 'Saffron'}
                  </span>
                  <h4 className="font-serif font-bold text-xs text-[#5C1318] group-hover:text-[#D96B27] transition truncate">
                    {product.title}
                  </h4>
                  <p className="text-xs font-semibold text-gray-900 mt-0.5">
                    Starting at {formatPrice(product.basePrice)}{' '}
                    {product.compareAtPrice && (
                      <span className="text-[10px] text-gray-400 line-through font-normal">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#D96B27] transition group-hover:translate-x-1" />
              </div>
            ))}

          {!query && (
            <div className="text-center py-6 text-xs text-gray-500">
              Type to search 100% Grade-1 Kashmir Saffron jars, gift boxes, and recipes.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
