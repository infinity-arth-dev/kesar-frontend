import React, { useState } from 'react';
import { Mail, Facebook, Instagram } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setEmail('');
  };

  return (
    <footer className="bg-white text-[#2D2A26] border-t border-gray-100">
      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-sm text-[#8B0000] tracking-wide">
              Maa Kesar - "One Land. One Legacy. One Saffron."
            </h3>
            <p className="text-xs text-[#5C5852] leading-relaxed">
              Experience the purity of homegrown saffron — straight from our farms to your doorstep. Shop online at Maa Kesar and discover the rich aroma, deep color, and unmatched quality that only true Indian saffron can offer. Order now and bring home a legacy of excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#8B0000]">
              QUICK LINKS
            </h4>
            <ul className="space-y-2 text-xs text-[#5C5852]">
              <li>
                <button onClick={() => navigate('/')} className="hover:text-[#8B0000] transition">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/collections/all')} className="hover:text-[#8B0000] transition">
                  Shop All
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/collections/all')} className="hover:text-[#8B0000] transition">
                  Search
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/pages/about-us')} className="hover:text-[#8B0000] transition">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/pages/contact')} className="hover:text-[#8B0000] transition">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#8B0000]">
              POLICIES
            </h4>
            <ul className="space-y-2 text-xs text-[#5C5852]">
              <li>
                <button onClick={() => navigate('/policies/privacy-policy')} className="hover:text-[#8B0000] transition">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/policies/shipping-policy')} className="hover:text-[#8B0000] transition">
                  Shipping Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/policies/refund-policy')} className="hover:text-[#8B0000] transition">
                  Refund and Return Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/policies/terms-of-service')} className="hover:text-[#8B0000] transition">
                  Terms and Condition
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/pages/cancellation-policies')} className="hover:text-[#8B0000] transition">
                  Cancellation Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#8B0000]">
              NEWSLETTER
            </h4>
            <p className="text-xs text-[#5C5852]">
              New subscribers receive 10% off their first purchase
            </p>
            <form onSubmit={handleSubmit} className="relative max-w-sm pt-2">
              <div className="relative border-b border-[#8B0000] pb-1 flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full text-xs text-[#2D2A26] placeholder-[#8C857B] bg-transparent focus:outline-none pr-8"
                  required
                />
                <button type="submit" className="text-[#8B0000] hover:text-[#5C1318] transition">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </form>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/people/Maakesar/61576099199368/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#2D2A26] hover:border-[#8B0000] hover:text-[#8B0000] transition"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com/maakesar"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#2D2A26] hover:border-[#8B0000] hover:text-[#8B0000] transition"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#8B1A1F] py-4 px-4 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div>
            Copyright © {new Date().getFullYear()} MAA KESAR
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-[#002970] text-white text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1">
              <span>▲</span> Razorpay
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
