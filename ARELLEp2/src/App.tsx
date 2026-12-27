import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShootsPage } from './pages/ShootsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <div className="min-h-screen flex flex-col bg-white text-[#181514]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalogue" element={<CollectionPage />} />
              <Route path="/catalogue/:slug" element={<ProductDetailPage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/collection/:slug" element={<ProductDetailPage />} />
              <Route path="/shoots" element={<ShootsPage />} />
              <Route path="/shoots/:seriesId" element={<ShootsPage />} />
              <Route path="/our-promise" element={<AboutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
};

export default App;
