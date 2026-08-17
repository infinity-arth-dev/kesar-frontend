import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Award, Heart, CheckCircle2, ChevronDown, ChevronUp, Star, Truck, Gift } from 'lucide-react';
import { Product, Category } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Logo } from '../components/Logo';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { productService } from '../services/productService';
import toast from 'react-hot-toast';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [prods, cats] = await Promise.all([
          productService.getProducts({ isBestSeller: true }),
          productService.getCategories(),
        ]);
        setBestsellers(prods);
        setCategories(cats);
      } catch (err) {
        toast.error("Failed to load home page data");
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const faqs = [
    {
      q: 'How can I check if Maa Kesar saffron is 100% pure?',
      a: 'Pure Kashmiri Mongra saffron releases color gradually in warm water, turning it into a brilliant golden-yellow hue over 10-15 minutes without dissolving or fading to white. Fake chemical-dyed saffron turns water dark red instantly and loses its color.',
    },
    {
      q: 'What makes Kashmiri Mongra Saffron superior to Iranian or Spanish saffron?',
      a: 'Kashmiri Mongra saffron has the world\'s highest crocin (color potency >240), safranal (fragrance), and picrocrocin (flavor) levels due to Pampore\'s high altitude, soil minerals, and ideal cold climate.',
    },
    {
      q: 'How should I store my Maa Kesar saffron jar?',
      a: 'Store your saffron jar in a cool, dark place away from direct sunlight, humidity, and moisture. Our airtight glass jars and tin containers preserve freshness and aroma for up to 3 years.',
    },
    {
      q: 'How much saffron should I consume daily?',
      a: 'A small pinch (3 to 5 strands) soaked in 2 tbsp of warm milk or water is ideal for daily consumption, tea, pregnancy care, or culinary dishes.',
    },
  ];

  const journeySteps = [
    {
      title: 'Pristine Valleys of Kashmir',
      desc: 'Born in the pristine valleys of Kashmir, where nature nurtures the finest saffron.',
      img: '/assets/6.webp',
    },
    {
      title: 'Handpicked with Precision',
      desc: 'Handpicked with precision and love, ensuring only the best strands make the cut.',
      img: '/assets/5_2.webp',
    },
    {
      title: 'Stringent Quality Checks',
      desc: 'Undergoes stringent quality checks to preserve purity, aroma, and vibrant color.',
      img: '/assets/7.webp',
    },
    {
      title: 'Advanced Facilities',
      desc: 'Safely transported to our advanced facilities, maintaining its natural essence.',
      img: '/assets/8.webp',
    },
    {
      title: 'Delivered Fresh to Home',
      desc: 'Delivered fresh to your home - because you deserve nothing but the finest saffron.',
      img: '/assets/1gof10.webp',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-12 sm:pb-16 bg-[#FDFBF7] text-[#2D2A26]">
      
      {/* Hero Slideshow Banner Section */}
      <HeroSlideshow navigate={navigate} />

      {/* 4 Feature Badges Section Below Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-start text-center">
          
          {/* Feature 1 */}
          <div className="flex flex-col items-center space-y-2 sm:space-y-4 p-1 sm:p-2">
            <div className="w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#E6E2D9] shadow-sm hover:scale-105 transition-transform duration-300">
              <img
                src="/assets/5_2.webp"
                alt="Timeless secrets of Ayurveda and Vitality"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-[10px] sm:text-sm lg:text-base font-semibold text-[#8B1E21] leading-tight max-w-[180px] sm:max-w-[240px]">
              Timeless secrets of Ayurveda and Vitality
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center space-y-2 sm:space-y-4 p-1 sm:p-2">
            <div className="w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#E6E2D9] shadow-sm hover:scale-105 transition-transform duration-300">
              <img
                src="/assets/6.webp"
                alt="Purely Homegrown Exclusively MAA KESAR"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-[10px] sm:text-sm lg:text-base font-semibold text-[#8B1E21] leading-tight max-w-[180px] sm:max-w-[240px]">
              Purely Homegrown Exclusively MAA KESAR
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center space-y-2 sm:space-y-4 p-1 sm:p-2">
            <div className="w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#E6E2D9] shadow-sm hover:scale-105 transition-transform duration-300">
              <img
                src="/assets/7.webp"
                alt="48 years of legacy of Growing Saffron"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-[10px] sm:text-sm lg:text-base font-semibold text-[#8B1E21] leading-tight max-w-[180px] sm:max-w-[240px]">
              48 years of legacy of Growing Saffron.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="flex flex-col items-center space-y-2 sm:space-y-4 p-1 sm:p-2">
            <div className="w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#E6E2D9] shadow-sm hover:scale-105 transition-transform duration-300">
              <img
                src="/assets/8.webp"
                alt="Trusted Shipping across India and The world"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-[10px] sm:text-sm lg:text-base font-semibold text-[#8B1E21] leading-tight max-w-[180px] sm:max-w-[240px]">
              Trusted Shipping across India and The world
            </p>
          </div>

        </div>
      </section>

      {/* Shop By Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FF6000]">
            Curated Collections
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D2A26]" style={{ fontFamily: 'Georgia, serif' }}>
            Shop by Category
          </h2>
          <p className="text-[10px] sm:text-xs text-[#5C5852] max-w-md mx-auto px-4">
            From single-gram glass jars to handcrafted royal wooden gift boxes for weddings and celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/collections/${cat.slug}`)}
              className="group bg-[#FDFBF7] rounded-xl border border-[#E6E2D9] overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#F4F1EC]">
                <img
                  src={cat.imageUrl || ''}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26]/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-white font-serif font-bold text-sm sm:text-base" style={{ fontFamily: 'Georgia, serif' }}>
                  {cat.name}
                </span>
              </div>
              <div className="p-3 sm:p-4 space-y-2 flex-1 flex flex-col justify-between">
                <p className="text-[10px] sm:text-xs text-[#5C5852] line-clamp-2">{cat.description}</p>
                <span className="text-[10px] sm:text-xs font-bold text-[#FF6000] group-hover:translate-x-1 transition flex items-center gap-1 uppercase tracking-wider">
                  Explore <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Legacy of Purity Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#8B1E21] rounded-lg p-6 sm:p-8 lg:p-10 bg-white grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#8B1E21] leading-snug" style={{ fontFamily: 'Georgia, serif' }}>
              Maa Kesar - A Legacy of Purity
            </h2>
            <div className="space-y-3 sm:space-y-4 text-[11px] sm:text-xs lg:text-sm text-[#4A4A4A] leading-relaxed">
              <p>
                For nearly half a century, Maa Kesar has stood for more than just saffron — it stands for a legacy, commitment, and cultivation. Unlike many brands that rely on external sourcing, we grow our saffron ourselves, on our own land, with generations of agricultural wisdom passed down through our family. This direct-from-the-source approach means there are no middlemen, no compromises — just pure, authentic saffron straight from our fields to your hands.
              </p>
              <p>
                Our saffron is hand-harvested with precision, dried using traditional methods, and packed with care to preserve its unmatched aroma, deep colour, and natural potency. Every delicate strand carries the richness of the Himalayan soil, the purity of natural farming, and the patience of a slow, respectful process that honors nature's timing. Over the decades, Maa Kesar has quietly become a trusted part of households, Ayurvedic practitioners, gourmet kitchens, and rituals across the country. People choose us not because we are the loudest, but because they've experienced the difference that honesty and dedication make.
              </p>
              <p>
                Maa Kesar isn't just saffron — it's the essence of genuine craftsmanship, natural cultivation, and a legacy nurtured with integrity.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/assets/costly-saffron-still-life-composition_1_540x.webp"
              alt="Maa Kesar - A Legacy of Purity"
              className="rounded-lg shadow-sm w-full max-w-md object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Best Sellers Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-[#E6E2D9] pb-4 gap-2">
          <div>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FF6000]">
              Customer Favorites
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D2A26]" style={{ fontFamily: 'Georgia, serif' }}>
              Bestsellers
            </h2>
          </div>
          <button
            onClick={() => navigate('/collections/bestsellers')}
            className="text-[10px] sm:text-xs font-bold border-b-2 border-[#FF6000] pb-1 uppercase tracking-wider text-[#2D2A26] hover:text-[#FF6000] transition"
          >
            View All
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-xs text-[#5C5852]">
            Loading top-selling saffron packs...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} navigate={navigate} />
            ))}
          </div>
        )}
      </section>

      {/* Luxury & Purity Box Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FDFBF7] rounded-2xl border border-[#E52E2E]/30 p-4 sm:p-6 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-5 flex justify-center">
              <img
                src="/assets/EPITOME.webp"
                alt="Maa Kesar Saffron Gift Box"
                referrerPolicy="no-referrer"
                className="rounded-xl border border-[#E6E2D9] w-full max-w-md object-cover shadow-sm"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-7 space-y-3 sm:space-y-4">
              <h2
                className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#8B0000]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Maa Kesar – The Epitome of Luxury &amp; Purity
              </h2>
              <div className="space-y-3 sm:space-y-4 text-[11px] sm:text-xs lg:text-sm text-[#5C5852] leading-relaxed">
                <p>
                  Encased in a handcrafted luxurious wooden box, the Maa Kesar Saffron Gift Box is a timeless expression of elegance, purity, and heritage. Each box holds the rarest, homegrown saffron, The rich red coloured threads, exuding an intoxicating aroma and unmatched potency, are a testament to the legacy of purity that Maa Kesar represents.
                </p>
                <p>
                  it is a symbol of prestige, wellness, and opulence. The smooth wooden finish, intricate detailing, and premium presentation make it the perfect gift for festive celebrations, cherished milestones, weddings or heartfelt gestures. Would you like to add any personal touches, such as a message inside the box or customised acrylic lettering? It will definitely be the masterpiece of luxury and authenticity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D2A26]" style={{ fontFamily: 'Georgia, serif' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-[10px] sm:text-xs text-[#5C5852] px-4">
            Everything you need to know about testing purity, dosage, and storage.
          </p>
        </div>

        <div className="space-y-2 sm:space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-[#FDFBF7] rounded-lg border border-[#E6E2D9] overflow-hidden shadow-2xs">
              <button
                onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                className="w-full text-left p-3 sm:p-4 flex items-center justify-between font-serif font-bold text-xs sm:text-sm text-[#2D2A26] hover:bg-[#FFF5F0] transition gap-2"
              >
                <span className="flex-1">{faq.q}</span>
                {faqOpen === idx ? <ChevronUp className="w-4 h-4 text-[#FF6000] flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#A09B93] flex-shrink-0" />}
              </button>
              {faqOpen === idx && (
                <div className="p-3 sm:p-4 pt-0 text-[10px] sm:text-xs text-[#5C5852] leading-relaxed border-t border-[#E6E2D9] bg-[#FFF5F0]/30">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};