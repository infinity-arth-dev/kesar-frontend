import React from 'react';

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = () => {
  const steps = [
    'Born in the pristine valleys of Kashmir, where nature nurtures the finest saffron.',
    'Handpicked with precision and love, ensuring only the best strands make the cut.',
    'Undergoes stringent quality checks to preserve purity, aroma, and vibrant color.',
    'Safely transported to our advanced facilities, maintaining its natural essence.',
    'Delivered fresh to your home - because you deserve nothing but the finest saffron.'
  ];

  return (
    <div className="bg-[#FAF6F0] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 text-[#2D2A26]">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#5C1318]">
            About Us
          </h1>
        </div>

        {/* Section Content Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EAD8C0] shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#5C1318]">
            Our Journey - From Tradition to Excellence
          </h2>

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Saffron is not just a spice; it's a story of dedication, patience, and legacy. At Maa Kesar, our journey begins in the breathtaking valleys of Kashmir, where the world's finest saffron blooms under the crisp mountain air. With hands that have perfected the art over generations, we carefully pick each delicate strand at the peak of its potency.
          </p>

          <div className="space-y-3 pt-2">
            {steps.map((text, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                <span className="w-2 h-2 rounded-full bg-[#D96B27] mt-2 flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};



