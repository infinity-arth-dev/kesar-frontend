import React from 'react';
import { Sparkles, Sun, Smile, HeartHandshake, Utensils, Activity, ArrowRight } from 'lucide-react';

interface BenefitsPageProps {
  navigate: (path: string) => void;
}

export const BenefitsPage: React.FC<BenefitsPageProps> = ({ navigate }) => {
  const benefits = [
    {
      num: '01',
      title: 'Glowing Skin Naturally',
      desc: 'Saffron is a time-tested beauty ingredient that brightens the complexion, fades pigmentation, and gives your skin a natural, healthy glow.',
      icon: <Sun className="w-5 h-5 text-[#FF6000]" />,
    },
    {
      num: '02',
      title: 'Uplifts Mood & Mental Clarity',
      desc: 'Packed with mood-boosting compounds, saffron helps reduce stress, anxiety, and supports better focus and memory.',
      icon: <Smile className="w-5 h-5 text-[#FF6000]" />,
    },
    {
      num: '03',
      title: 'Gentle Wellness for Mothers & Babies',
      desc: 'Traditionally used during pregnancy, saffron (when taken in moderation) may support digestion, immunity, and relaxation for expecting mothers.',
      icon: <HeartHandshake className="w-5 h-5 text-[#FF6000]" />,
    },
    {
      num: '04',
      title: 'Elevates Every Dish',
      desc: 'A few strands of saffron transform recipes with a luxurious aroma, vibrant color, and delicate flavor, making it a treasured culinary spice.',
      icon: <Utensils className="w-5 h-5 text-[#FF6000]" />,
    },
    {
      num: '05',
      title: 'Supports Heart & Digestive Health',
      desc: 'Saffron’s powerful antioxidants help lower cholesterol, improve digestion, and promote overall cardiovascular wellness.',
      icon: <Activity className="w-5 h-5 text-[#FF6000]" />,
    },
  ];

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 px-4 sm:px-6 lg:px-8 text-[#2D2A26]">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Main Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-[#FFF5F0] border border-[#FFD0B8] text-[#E52E2E] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6000]" />
            Natural Healing & Wellness
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#2D2A26] leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Benefits of Saffron
          </h1>

          <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed font-normal pt-1">
            Revered for centuries in Ayurveda and backed by modern science, 100% Grade-1 Kashmiri Mongra Saffron brings holistic vitality, radiant beauty, and culinary excellence to your daily life.
          </p>
        </div>

        {/* 5 Key Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {benefits.map((b) => (
            <div 
              key={b.num}
              className="bg-white p-6 rounded-2xl border border-[#E6E2D9] shadow-2xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 bg-[#FFF5F0] border border-[#FFD0B8] rounded-full flex items-center justify-center font-bold text-xs text-[#E52E2E]">
                    {b.num}
                  </span>
                  <div className="p-2.5 bg-[#FFF5F0] rounded-xl">
                    {b.icon}
                  </div>
                </div>

                <h3 className="font-serif font-bold text-lg text-[#2D2A26] pt-1" style={{ fontFamily: 'Georgia, serif' }}>
                  {b.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5C5852] leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Special CTA Card */}
          <div className="bg-[#FFF5F0] border border-[#FFD0B8] p-6 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#E52E2E]">
                100% Pure Mongra Assurance
              </span>
              <h3 className="font-serif font-bold text-lg text-[#2D2A26]" style={{ fontFamily: 'Georgia, serif' }}>
                Taste & Feel The Golden Difference
              </h3>
              <p className="text-xs text-[#5C5852] leading-relaxed">
                Directly harvested from Pampore, Kashmir with ISO 3632 Grade-1 crocin potency certification.
              </p>
            </div>

            <button
              onClick={() => navigate('/collections/all')}
              className="bg-[#E52E2E] hover:bg-[#C62828] text-white font-semibold text-xs px-6 py-3 rounded-xs transition shadow-xs flex items-center justify-center gap-2 uppercase tracking-wider w-full"
            >
              Shop Pure Saffron <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

