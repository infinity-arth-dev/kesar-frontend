import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { CartProvider } from './context/CartContext';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BenefitsPage } from './pages/BenefitsPage';
import { RecipesPage } from './pages/RecipesPage';
import { BlogsPage } from './pages/BlogsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PaymentPage } from './pages/PaymentPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { AccountPage } from './pages/AccountPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CmsPage } from './pages/CmsPage';
import { AdminPage } from './pages/AdminPage';

export function App() {
  const [path, setPath] = useState<string>(window.location.pathname || '/');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (newPath: string) => {
    window.history.pushState({}, '', newPath);
    setPath(newPath);
    window.scrollTo(0, 0);
  };

  // Helper to render current page based on path matching
  const renderPage = () => {
    // Exact paths
    if (path === '/' || path === '') return <HomePage navigate={navigate} />;
    if (path === '/pages/health-benefits') return <BenefitsPage navigate={navigate} />;
    if (path === '/pages/about-us') return <AboutPage navigate={navigate} />;
    if (path === '/pages/contact') return <ContactPage navigate={navigate} />;
    if (path === '/pages/wishlist') return <WishlistPage navigate={navigate} />;
    if (path === '/cart') return <CartPage navigate={navigate} />;
    if (path === '/checkout' || path === '/payment') return <PaymentPage navigate={navigate} />;
    if (path === '/account/login') return <LoginPage navigate={navigate} />;
    if (path === '/account/register') return <RegisterPage navigate={navigate} />;
    if (path.startsWith('/account')) return <AccountPage navigate={navigate} />;
    if (path === '/admin') return <AdminPage navigate={navigate} />;

    // Checkout success with query params
    if (path.startsWith('/checkout/success')) {
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get('orderId') || '';
      return <OrderSuccessPage orderId={orderId} navigate={navigate} />;
    }

    // Collections shop pages
    if (path.startsWith('/collections/')) {
      const slug = path.replace('/collections/', '') || 'all';
      return <ShopPage categorySlug={slug} navigate={navigate} />;
    }

    // Product Detail Page
    if (path.startsWith('/products/')) {
      const slug = path.replace('/products/', '');
      return <ProductDetailPage slug={slug} navigate={navigate} />;
    }

    // Recipes
    if (path.startsWith('/recipes')) {
      const postSlug = path.replace('/recipes/', '').replace('/recipes', '');
      return <RecipesPage postSlug={postSlug} navigate={navigate} />;
    }

    // Blogs & Articles
    if (path.startsWith('/blogs')) {
      if (path.startsWith('/blogs/recipes')) {
        const postSlug = path.replace('/blogs/recipes/', '').replace('/blogs/recipes', '');
        return <RecipesPage postSlug={postSlug} navigate={navigate} />;
      }
      const postSlug = path.replace('/blogs/', '').replace('/blogs', '');
      return <BlogsPage postSlug={postSlug} navigate={navigate} />;
    }

    // Policy CMS Pages
    if (path.startsWith('/policies/') || path.startsWith('/pages/')) {
      const cmsSlug = path.replace('/policies/', '').replace('/pages/', '');
      return <CmsPage slug={cmsSlug} />;
    }

    // Fallback
    return <HomePage navigate={navigate} />;
  };

  const isStandalonePortal = path.startsWith('/admin') || path.startsWith('/account') || path === '/payment' || path.startsWith('/checkout');

  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          {isStandalonePortal ? (
            <main className="min-h-screen bg-[#FAF6F0] text-[#2D2A26]">
              {renderPage()}
            </main>
          ) : (
            <div className="min-h-screen flex flex-col font-sans bg-[#FDFBF7] text-[#2D2A26] selection:bg-[#FF6000] selection:text-white">
              
              {/* Header */}
              <Header
                navigate={navigate}
                onOpenCart={() => setCartDrawerOpen(true)}
                onOpenSearch={() => setSearchModalOpen(true)}
              />

              {/* Page Content View */}
              <main className="flex-1">
                {renderPage()}
              </main>

              {/* Footer */}
              <Footer navigate={navigate} />

              {/* Global Overlays & Modals */}
              <CartDrawer
                isOpen={cartDrawerOpen}
                onClose={() => setCartDrawerOpen(false)}
                navigate={navigate}
              />

              <SearchModal
                isOpen={searchModalOpen}
                onClose={() => setSearchModalOpen(false)}
                navigate={navigate}
              />

            </div>
          )}
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;
