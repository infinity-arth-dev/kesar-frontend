import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, Award, Truck, Sparkles } from 'lucide-react';
import { formatPrice } from '../utils/format';

interface HeroSlideshowProps {
  navigate: (path: string) => void;
}

export interface SlideData {
  id: number;
  badge: string;
  title: string;
  highlightText: string;
  description: string;
  primaryCtaText: string;
  primaryCtaPath: string;
  secondaryCtaText: string;
  secondaryCtaPath: string;
  accentColor: string;
  imageComponent: React.ReactNode;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({ navigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides: SlideData[] = [
    {
      id: 0,
      badge: "Artisanal & Authentic Kashmir",
      title: "A Mother's",
      highlightText: "Golden Blessing",
      description: "Direct from our family farms in the heart of Kashmir. Hand-harvested, traditionally dried, and packed with 100% Grade-1 Mongra purity for daily cooking and tea.",
      primaryCtaText: "SHOP THE COLLECTION",
      primaryCtaPath: "/collections/all",
      secondaryCtaText: "OUR STORY",
      secondaryCtaPath: "/pages/about-us",
      accentColor: "#E52E2E",
      imageComponent: (
        <img
          src="/assets/hero1.webp"
          alt="Artisanal & Authentic Kashmir Saffron"
  className="absolute inset-0 w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: 1,
      badge: "Royal Festive Gifting",
      title: "The Sacred Gift of",
      highlightText: "Auspicious Shagun",
      description: "Curated luxury gift hampers featuring Maa Kesar Homegrown Saffron, premium almonds, cashews, and golden silk keepsakes for weddings and grand celebrations.",
      primaryCtaText: "EXPLORE SHAGUN HAMPERS",
      primaryCtaPath: "/collections/all",
      secondaryCtaText: "VIEW GIFT BOX",
      secondaryCtaPath: "/products/maa-kesar-handcrafted-wooden-saffron-gift-box",
      accentColor: "#FF6000",
      imageComponent: (
        <img
          src="/assets/hero2.webp"
          alt="Royal Festive Gifting Saffron Hamper"
  className="absolute inset-0 w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: 2,
      badge: "Handcrafted Teakwood Box",
      title: "Kashmir Red Gold In",
      highlightText: "Airtight Wooden Chests",
      description: "Preserved in vacuum-sealed acrylic pods and presented in solid teakwood presentation boxes to lock in crocin color potency and safranal aroma for years.",
      primaryCtaText: "VIEW WOODEN GIFT BOX",
      primaryCtaPath: "/products/maa-kesar-handcrafted-wooden-saffron-gift-box",
      secondaryCtaText: "RETAIL 3-PACKS",
      secondaryCtaPath: "/collections/retail-packs",
      accentColor: "#E52E2E",
      imageComponent: (
        <img
          src="/assets/hero3.webp"
          alt="Handcrafted Teakwood Wooden Saffron Box"
  className="absolute inset-0 w-full h-full object-contain"
        />
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentSlide]);

  const activeSlide = slides[currentSlide];

  return (
    <section 
      className="relative bg-[#FDFBF7] pt-3 pb-8 lg:pt-4 lg:pb-12 px-4 sm:px-6 lg:px-12 border-b border-[#E6E2D9] overflow-hidden"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-5 space-y-7 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 bg-[#FFF5F0] border border-[#FFD0B8] text-[#E52E2E] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest shadow-sm">
                <Sparkles className="w-4 h-4 text-[#FF6000]" />
                {activeSlide.badge}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-[1.15] text-[#2D2A26]" style={{ fontFamily: 'Georgia, serif' }}>
                {activeSlide.title} <br />
                <span className="italic text-[#FF6000]">{activeSlide.highlightText}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#5C5852] leading-relaxed max-w-xl font-normal">
                {activeSlide.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate(activeSlide.primaryCtaPath)}
                className="bg-[#E52E2E] text-white px-7 py-3.5 rounded-sm font-semibold tracking-wide text-sm hover:bg-[#C62828] transition-all flex items-center gap-2 shadow-md uppercase"
              >
                {activeSlide.primaryCtaText} <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => navigate(activeSlide.secondaryCtaPath)}
                className="border border-[#E52E2E] text-[#E52E2E] px-7 py-3.5 rounded-sm font-semibold tracking-wide text-sm hover:bg-[#E52E2E] hover:text-white transition-all uppercase"
              >
                {activeSlide.secondaryCtaText}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-[#E6E2D9] flex flex-wrap items-center gap-5 text-xs text-[#5C5852] font-bold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF6000]" /> ISO 3632 Certified
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#FF6000]" /> Pampore Farms
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#FF6000]" /> Free Express Ship &gt;{formatPrice(499)}
              </div>
            </div>
          </div>

          {/* Right Image - Expanded Large View */}
          <div className="lg:col-span-7 relative order-1 lg:order-2 flex justify-center">
            <div className="relative w-full h-[480px] sm:h-[580px] lg:h-[700px] overflow-hidden">
              <div className="w-full h-full">
                {activeSlide.imageComponent}
              </div>

              {/* Dot Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-white w-6' 
                        : 'bg-white/50 hover:bg-white/80 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};