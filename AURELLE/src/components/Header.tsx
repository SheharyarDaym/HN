import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useInquiry } from '../context/InquiryContext';
import { AURELLE_EASE } from './MotionPrimitives';

const LEFT_LINKS = [
  { label: 'SHOP', to: '/shop' },
  { label: 'COLLECTIONS', to: '/collections' },
  { label: 'SHOOTS', to: '/shoots' },
];

const RIGHT_LINKS = [
  { label: 'OUR CRAFT', to: '/our-craft' },
  { label: 'CONTACT', to: '/contact' },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const { totalCount, openBag, openSearch } = useInquiry();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  const marqueeItems = [...BRAND.announcementItems, ...BRAND.announcementItems];

  return (
    <>
      {/* Aurelle Announcement Marquee Bar */}
      <div className="w-full overflow-hidden bg-[#1c1a16] text-[#f7f3eb] border-b border-[#1c1a16]">
        <div className="py-2.5 flex items-center">
          <div className="animate-aurelle-marquee flex items-center whitespace-nowrap">
            {marqueeItems.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center text-[10px] sm:text-[11px] font-normal tracking-[0.24em] uppercase text-[#efe8dc]/90"
              >
                <span className="px-6">{item}</span>
                <span className="text-[#8e7142]">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Aurelle Sticky Minimalist 3-Zone Header */}
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${
          scrolled
            ? 'bg-[#fcfaf5]/95 backdrop-blur-md border-[#ddd4c4]'
            : 'bg-[#fcfaf5]/90 backdrop-blur-sm border-[#ddd4c4]/80'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-[68px] lg:h-[76px] grid grid-cols-3 items-center">
          {/* Left Navigation (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center p-1.5 -ml-1.5 text-[#1c1a16] hover:text-[#8e7142] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Left">
              {LEFT_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nav-link-aurelle ${isActive(link.to) ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <div className="flex justify-center">
            <Link
              to="/"
              className="group flex flex-col items-center text-center focus:outline-none"
              aria-label="Haroon Nadeem Jewellers Home"
            >
              <span className="font-serif text-[20px] sm:text-[23px] lg:text-[26px] font-normal tracking-[0.22em] text-[#1c1a16] leading-none transition-colors group-hover:text-[#8e7142]">
                {BRAND.shortName}
              </span>
              <span className="mt-1 hidden sm:block text-[8px] lg:text-[9px] tracking-[0.34em] uppercase text-[#9a917f]">
                Jewellers · Lahore
              </span>
            </Link>
          </div>

          {/* Right Navigation & Utility Icons */}
          <div className="flex items-center justify-end gap-5 lg:gap-7">
            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Right">
              {RIGHT_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nav-link-aurelle ${isActive(link.to) ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4 pl-1 lg:border-l lg:border-[#ddd4c4] lg:pl-6">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search catalogue"
                className="text-[#1c1a16] hover:text-[#8e7142] transition-colors p-1"
              >
                <Search className="w-[17px] h-[17px]" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={openBag}
                aria-label="Open inquiry selection bag"
                className="relative inline-flex items-center gap-1.5 text-[#1c1a16] hover:text-[#8e7142] transition-colors p-1"
              >
                <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.5} />
                {totalCount > 0 && (
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1c1a16] px-1 text-[9px] font-medium tracking-normal text-[#fcfaf5]">
                    {totalCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#141414]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.45, ease: AURELLE_EASE }}
              className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-[360px] bg-[#fcfaf5] border-r border-[#ddd4c4] flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#ddd4c4]">
                  <div>
                    <p className="font-serif text-[20px] tracking-[0.2em] text-[#1c1a16]">
                      {BRAND.shortName}
                    </p>
                    <p className="text-[9px] tracking-[0.28em] uppercase text-[#9a917f] mt-0.5">
                      Suha Bazar, Lahore
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-[#1c1a16] hover:text-[#8e7142]"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col space-y-5">
                  {[...LEFT_LINKS, ...RIGHT_LINKS, { label: 'SIZE GUIDE', to: '/size-guide' }, { label: 'FAQ', to: '/faq' }].map(
                    (item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="font-serif text-[28px] leading-tight text-[#1c1a16] hover:text-[#8e7142] transition-colors flex items-center justify-between"
                      >
                        <span>
                          {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                        </span>
                        <span className="text-[11px] font-sans tracking-[0.2em] text-[#9a917f]">
                          →
                        </span>
                      </Link>
                    )
                  )}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#ddd4c4] space-y-2 text-[12px] text-[#6f675a]">
                <p className="eyebrow">THE SHOWROOM</p>
                <p>{BRAND.address}</p>
                <p className="pt-1">
                  <a href={BRAND.phoneHref} className="hover:text-[#1c1a16] transition-colors">
                    {BRAND.phone}
                  </a>{' '}
                  · WhatsApp {BRAND.whatsapp}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
