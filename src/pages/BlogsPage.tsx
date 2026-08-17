import React, { useState, useEffect } from 'react';
import { Sparkles, Clock, User, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';
import { blogService } from '../services/blogService';
import toast from 'react-hot-toast';

interface BlogsPageProps {
  postSlug?: string;
  navigate: (path: string) => void;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({ navigate, postSlug }) => {
  const [article, setArticle] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await blogService.getBlogs();
        
        // If postSlug is provided, find that specific post, otherwise use the main featured post
        if (postSlug) {
          const found = data.find((p) => p.slug === postSlug);
          setArticle(found || data[0] || null);
        } else {
          const found = data.find((p) => p.slug === 'the-soul-of-the-himalayas-in-every-strand-discover-maa-kesars-pure-saffron') || data[0];
          setArticle(found);
        }
      } catch (err) {
        toast.error("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [postSlug]);

  // Loading skeleton
  if (loading) {
    return (
      <div className="bg-[#FDFBF7] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-white border border-[#E6E2D9] rounded-3xl p-6 sm:p-12 shadow-sm space-y-8 animate-pulse">
            <div className="space-y-4 text-center max-w-3xl mx-auto">
              <div className="h-6 w-32 bg-gray-200 rounded-full mx-auto"></div>
              <div className="h-12 sm:h-16 bg-gray-200 rounded-lg mx-auto max-w-2xl"></div>
              <div className="h-4 w-48 bg-gray-200 rounded mx-auto"></div>
            </div>
            <div className="h-64 sm:h-96 bg-gray-200 rounded-2xl"></div>
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-11/12"></div>
              <div className="h-4 bg-gray-200 rounded w-10/12"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-9/12"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-6 sm:py-10 px-4 sm:px-6 lg:px-8 text-[#2D2A26]">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">

        {/* Main Readable Blog Article Section */}
        {!loading && article && (
          <article className="bg-white border border-[#E6E2D9] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm space-y-6 sm:space-y-8">
            
            {/* Title Header */}
            <div className="space-y-3 sm:space-y-4 text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1.5 bg-[#FFF5F0] border border-[#FFD0B8] text-[#E52E2E] px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF6000]" /> Himalayan Saffron Journal
              </span>

              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#E52E2E] leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-[#8C857B] pt-2 border-b border-[#F0ECE1] pb-4 sm:pb-6">
                <span className="font-medium text-[#2D2A26] flex items-center gap-1">
                  <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  {article.author || 'Maa Kesar Editorial'}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  {article.publishedAt}
                </span>
                <span>•</span>
                <span>{article.readTime || '5 min read'}</span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-[#E6E2D9] shadow-xs">
              <img
                src={article.coverImage || '/assets/saffron-spice-still-life-composition_a15d1d9d-378b-4929-b5d5-90bc7304f4d0_540x.webp'}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[460px] object-cover"
                loading="lazy"
              />
            </div>

            {/* Clean Full Article Text (Styled & Cleanly Readable) */}
            <div className="text-sm sm:text-base lg:text-lg text-[#3A3732] leading-relaxed space-y-4 sm:space-y-6 pt-2 sm:pt-4 max-w-3xl mx-auto font-sans">
              {article.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h2 key={idx} className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-[#E52E2E] pt-4 sm:pt-6 pb-2 border-b border-[#F0ECE1]" style={{ fontFamily: 'Georgia, serif' }}>
                      {paragraph.replace('### ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('* ')) {
                  const items = paragraph.split('\n');
                  return (
                    <ul key={idx} className="list-disc pl-4 sm:pl-6 space-y-2 sm:space-y-3 text-sm sm:text-base text-[#4A4640]">
                      {items.map((it, i) => {
                        const cleanItem = it.replace('* ', '');
                        const parts = cleanItem.split(/\*\*(.*?)\*\*/g);
                        return (
                          <li key={i}>
                            {parts.map((part, pIdx) =>
                              pIdx % 2 === 1 ? (
                                <strong key={pIdx} className="font-semibold text-[#E52E2E]">{part}</strong>
                              ) : (
                                part
                              )
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                
                const parts = paragraph.split(/\*\*(.*?)\*\*/g);
                return (
                  <p key={idx} className="text-sm sm:text-base text-[#4A4640] leading-relaxed">
                    {parts.map((part, pIdx) =>
                      pIdx % 2 === 1 ? (
                        <strong key={pIdx} className="font-semibold text-[#E52E2E]">{part}</strong>
                      ) : (
                        part
                      )
                    )}
                  </p>
                );
              })}
            </div>

            {/* Footer Callout */}
            <div className="bg-[#FFF5F0] border border-[#FFD0B8] rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto mt-6 sm:mt-10">
              <p className="text-base sm:text-lg font-serif font-bold text-[#E52E2E]">
                Maa Kesar – Pure Saffron, Born in the Himalayas.
              </p>
              <p className="text-xs sm:text-sm text-[#5C5852]">
                Experience the untouched purity of nature's finest gift, in every golden strand.
              </p>
              <button
                onClick={() => navigate('/collections/all')}
                className="bg-[#E52E2E] hover:bg-[#C62828] text-white text-xs sm:text-sm font-bold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full transition shadow-sm uppercase tracking-widest inline-flex items-center gap-2"
              >
                Shop Pure Kashmir Mongra Saffron <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        )}

        {/* No Article Found */}
        {!loading && !article && (
          <div className="bg-white border border-[#E6E2D9] rounded-3xl p-8 sm:p-12 text-center shadow-sm">
            <p className="text-gray-500 text-sm sm:text-base font-sans">No blog post found.</p>
            <button
              onClick={() => navigate('/')}
              className="mt-4 text-[#E52E2E] font-bold text-sm hover:underline"
            >
              Return to Home
            </button>
          </div>
        )}

      </div>
    </div>
  );
};