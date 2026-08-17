import React, { useState } from 'react';
import { ShoppingBag, Heart, User, Search, Menu, X, ShieldCheck, Sparkles, Award, Settings } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { Logo } from './Logo';
import { formatPrice } from '../utils/format';

interface HeaderProps {
  onOpenSearch: () => void;
  navigate: (path: string) => void;
  currentPath?: string;
  onOpenCart?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch, navigate, currentPath = '' }) => {
  const { totalCount, openCart, amountNeededForFreeShipping } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Shop All', path: '/collections/all' },
    { label: 'Bestsellers', path: '/collections/bestsellers' },
    { label: 'Benefits', path: '/pages/benefits-of-saffron' },
    { label: 'Recipes', path: '/recipes' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'About Us', path: '/pages/about-us' },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7] shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#E52E2E] via-[#FF5500] to-[#E52E2E] text-white text-[11px] font-medium tracking-widest uppercase py-1.5 px-4 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center gap-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FFA000]" />
            <span>
              {amountNeededForFreeShipping > 0
                ? `Free Shipping on orders above ${formatPrice(499)}! (Add ${formatPrice(amountNeededForFreeShipping)} more)`
                : 'Free Shipping Unlocked on Your Order!'}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[10px] text-white/90">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#FFA000]" /> 100% Pure Kashmir Grade-1
            </span>
            <span className="flex items-center gap-1">
              <Award className="w-3 h-3 text-[#FFA000]" /> ISO 3632 Certified
            </span>
          </div>
        </div>
      </div>

      {/* Main Header Navigation */}
      <div className="border-b border-[#E6E2D9] bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#E52E2E] hover:bg-[#FFF5F0] rounded-lg transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo & Slogan */}
          <Logo size="md" onClick={() => navigate('/')} />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`text-[12px] font-semibold tracking-wider uppercase transition-colors hover:text-[#FF6000] relative py-1 ${
                    isActive ? 'text-[#E52E2E]' : 'text-[#2D2A26]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6000] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Icon */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#E52E2E] hover:bg-[#FFF5F0] rounded-full transition relative"
              title="Search Products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => navigate('/pages/wishlist')}
              className="p-2 text-[#E52E2E] hover:bg-[#FFF5F0] rounded-full transition relative"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#FF6000] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={openCart}
              className="p-2 text-[#E52E2E] hover:bg-[#FFEAE0] rounded-full transition relative flex items-center gap-1.5 bg-[#FFF5F0] border border-[#FFD0B8] px-3.5 py-1.5"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#E52E2E]" />
              <span className="text-xs font-semibold text-[#E52E2E] hidden sm:inline">Cart</span>
              {totalCount > 0 && (
                <span className="w-4 h-4 bg-[#FF6000] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>

            {/* User Account / Menu */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="p-2 text-[#E52E2E] hover:bg-[#FFF5F0] rounded-full transition"
                title="Account"
              >
                <User className="w-5 h-5" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#FDFBF7] border border-[#E6E2D9] rounded-xl shadow-lg py-2 z-50 text-sm">
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-2 border-b border-[#E6E2D9]">
                        <p className="font-semibold text-[#E52E2E] truncate">{user?.name}</p>
                        <p className="text-xs text-[#5C5852] truncate">{user?.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          navigate('/account');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-[#FFF5F0] text-[#2D2A26] font-medium"
                      >
                        My Account & Orders
                      </button>
                      {isAdmin && (
                        <button
                          onClick={() => {
                            navigate('/admin');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-[#FFF5F0] text-[#FF6000] font-semibold flex items-center gap-2"
                        >
                          <Settings className="w-4 h-4" /> Admin Portal
                        </button>
                      )}
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                          navigate('/');
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 border-t border-[#E6E2D9] font-medium mt-1"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          navigate('/account/login');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-[#FFF5F0] text-[#E52E2E] font-semibold"
                      >
                        Sign In / Register
                      </button>
                      <button
                        onClick={() => {
                          navigate('/account/register');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-[#FFF5F0] text-[#5C5852]"
                      >
                        Create Account
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFBF7] border-b border-[#E6E2D9] px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className="block w-full text-left py-2.5 px-3 rounded-lg text-[#E52E2E] font-medium hover:bg-[#FFF5F0] transition text-xs tracking-wider uppercase"
            >
              {link.label}
            </button>
          ))}
          {isAdmin && (
            <button
              onClick={() => handleNavClick('/admin')}
              className="block w-full text-left py-2.5 px-3 rounded-lg text-[#FF6000] font-bold hover:bg-[#FFF5F0] transition text-xs uppercase"
            >
              👑 Admin Management Portal
            </button>
          )}
        </div>
      )}
    </header>
  );
};
