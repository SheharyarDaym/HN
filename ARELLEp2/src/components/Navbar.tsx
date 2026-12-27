import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { HNJ_BRAND } from '../data/hnjData';
import { LUXURY_EASE } from './Reveal';

// Exact Navigation Items from haroonnadeemjewellers.com (Image 2)
const NAV_LINKS = [
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'Shoots', to: '/shoots' },
  { label: 'Our Promise', to: '/our-promise' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [overTransparentZone, setOverTransparentZone] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const checkHeaderState = () => {
      setScrolled(window.scrollY > 40);

      const headerProbeY = 44;
      const zones = document.querySelectorAll<HTMLElement>(
        '[data-navbar-theme="transparent"]'
      );
      let inTransparentZone = false;
      zones.forEach((zone) => {
        const rect = zone.getBoundingClientRect();
        if (rect.top <= headerProbeY && rect.bottom > headerProbeY) {
          inTransparentZone = true;
        }
      });
      setOverTransparentZone(inTransparentZone);
    };

    window.addEventListener('scroll', checkHeaderState, { passive: true });
    window.addEventListener('resize', checkHeaderState, { passive: true });
    checkHeaderState();
    return () => {
      window.removeEventListener('scroll', checkHeaderState);
      window.removeEventListener('resize', checkHeaderState);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparent = !scrolled || overTransparentZone;
  const overDarkHero = isTransparent;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          !isTransparent
            ? 'bg-white/94 backdrop-blur-md border-b border-[#d6d3d1]/75 text-[#181514] py-3.5'
            : 'bg-gradient-to-b from-[#0c0c0c]/75 via-[#0c0c0c]/25 to-transparent text-white py-5'
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 grid grid-cols-3 items-center">
          {/* Left Navigation (Exact Image 2 Items: Catalogue, Shoots, Our Promise, Contact) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
              {NAV_LINKS.map((item) => {
                const active = pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`text-[13px] font-normal tracking-[-0.01em] whitespace-nowrap transition-colors ${
                      active
                        ? overDarkHero
                          ? 'text-[#c5a880]'
                          : 'text-[#181514] font-medium'
                        : overDarkHero
                        ? 'text-white/82 hover:text-white'
                        : 'text-[#777774] hover:text-[#181514]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Serif Wordmark */}
          <div className="flex justify-center">
            <Link to="/" className="group text-center leading-none">
              <span className="font-serif text-[21px] sm:text-[25px] font-medium tracking-[0.14em] block transition-colors group-hover:text-[#c5a880]">
                {HNJ_BRAND.wordmark}
              </span>
              <span
                className={`mt-1 hidden sm:block text-[8px] lg:text-[9px] tracking-[0.26em] uppercase ${
                  overDarkHero ? 'text-white/65' : 'text-[#8a847c]'
                }`}
              >
                {HNJ_BRAND.subtitle}
              </span>
            </Link>
          </div>

          {/* Right Pill CTA */}
          <div className="flex justify-end">
            <Link
              to="/catalogue"
              className={`inline-flex items-center gap-1.5 rounded-full px-4 sm:px-6 py-2.5 text-[11px] sm:text-[12px] font-medium tracking-[0.06em] transition-all duration-300 ${
                overDarkHero
                  ? 'bg-white text-[#181514] hover:bg-[#c5a880] hover:text-[#0c0c0c]'
                  : 'bg-[#181514] text-white hover:bg-[#c5a880] hover:text-[#0c0c0c]'
              }`}
            >
              <span>View Catalogue</span>
              <ArrowUpRight className="w-3.5 h-3.5 hidden sm:block" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="fixed inset-y-0 left-0 z-50 w-[84vw] max-w-[340px] bg-[#0c0c0c] text-white p-7 flex flex-col justify-between border-r border-white/10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div>
                    <span className="font-serif text-[21px] tracking-[0.14em] block">
                      {HNJ_BRAND.wordmark}
                    </span>
                    <span className="text-[9px] tracking-[0.22em] uppercase text-[#c5a880] mt-0.5 block">
                      {HNJ_BRAND.subtitle}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-1.5 text-white/80 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {[{ label: 'Home', to: '/' }, ...NAV_LINKS].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="font-serif text-[32px] leading-tight text-white hover:text-[#c5a880] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-2 text-[13px] text-[#8a847c]">
                <p className="text-white">{HNJ_BRAND.location}</p>
                <p>
                  {HNJ_BRAND.phone} · WhatsApp {HNJ_BRAND.whatsapp}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
