import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { InquiryProvider } from './context/InquiryContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InquiryDrawer } from './components/InquiryDrawer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ShootsPage } from './pages/ShootsPage';
import { OurCraftPage } from './pages/OurCraftPage';
import { ContactPage } from './pages/ContactPage';
import { SizeGuidePage } from './pages/SizeGuidePage';
import { ReturnsPage } from './pages/ReturnsPage';
import { FaqPage } from './pages/FaqPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <InquiryProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#fcfaf5] text-[#1c1a16]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/catalogue" element={<ShopPage />} />
              <Route path="/categories/:slug" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/item/:id" element={<ProductDetailPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:slug" element={<CollectionsPage />} />
              <Route path="/shoots" element={<ShootsPage />} />
              <Route path="/shoots/:seriesId" element={<ShootsPage />} />
              <Route path="/our-craft" element={<OurCraftPage />} />
              <Route path="/our-promise" element={<OurCraftPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/size-guide" element={<SizeGuidePage />} />
              <Route path="/returns" element={<ReturnsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <InquiryDrawer />
          <SearchModal />
        </div>
      </InquiryProvider>
    </BrowserRouter>
  );
};

export default App;
