import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND, CATEGORIES } from '../data/catalog';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#fcfaf5] border-t border-[#ddd4c4] text-[#1c1a16]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 pb-12 lg:pt-24 lg:pb-14">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: SHOP */}
          <div className="lg:col-span-3 space-y-5">
            <Link
              to="/shop"
              className="eyebrow block text-[#9a917f] hover:text-[#1c1a16] transition-colors"
            >
              SHOP
            </Link>
            <ul className="space-y-2.5 text-[14px] text-[#6f675a]">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="hover:text-[#1c1a16] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categories/bracelets"
                  className="hover:text-[#1c1a16] transition-colors"
                >
                  Bracelets & Diamonds
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#1c1a16] hover:text-[#8e7142] transition-colors">
                  All Pieces
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: HOUSE */}
          <div className="lg:col-span-2 space-y-5">
            <p className="eyebrow">HOUSE</p>
            <ul className="space-y-2.5 text-[14px] text-[#6f675a]">
              <li>
                <Link to="/our-craft" className="hover:text-[#1c1a16] transition-colors">
                  Our Craft & Promise
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#1c1a16] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/shoots" className="hover:text-[#1c1a16] transition-colors">
                  Editorial Shoots
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1c1a16] transition-colors">
                  Showroom & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: CARE */}
          <div className="lg:col-span-3 space-y-5">
            <p className="eyebrow">CARE</p>
            <ul className="space-y-2.5 text-[14px] text-[#6f675a]">
              <li>
                <Link to="/size-guide" className="hover:text-[#1c1a16] transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#1c1a16] transition-colors">
                  84% Gold Back Guarantee
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#1c1a16] transition-colors">
                  Zero Making Charges
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#1c1a16] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>

            <div className="pt-3 border-t border-[#ddd4c4]/70 text-[12px] text-[#6f675a] space-y-1">
              <p className="text-[#1c1a16]">{BRAND.shortAddress}</p>
              <p>
                <a href={BRAND.phoneHref} className="hover:text-[#8e7142] transition-colors">
                  {BRAND.phone}
                </a>{' '}
                · WA {BRAND.whatsapp}
              </p>
            </div>
          </div>

          {/* Column 4: NEWSLETTER (Exact Aurelle Pattern) */}
          <div className="lg:col-span-4 space-y-5">
            <p className="eyebrow">NEWSLETTER</p>
            <h4 className="font-serif text-[28px] leading-[1.2] text-[#1c1a16]">
              Quiet updates, occasionally.
            </h4>
            <p className="text-[13px] leading-relaxed text-[#6f675a] max-w-sm">
              Private previews of bridal releases, gold craftsmanship notes, and seasonal
              collections from our Lahore atelier.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2.5 py-3 px-4 border border-[#8e7142]/40 bg-[#f7f3eb] text-[12px] tracking-[0.12em] uppercase text-[#1c1a16]">
                <Check className="w-4 h-4 text-[#8e7142]" />
                <span>You are on the private list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex items-stretch border-b border-[#1c1a16]/60 focus-within:border-[#8e7142] transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent py-3 pr-3 text-[14px] text-[#1c1a16] placeholder:text-[#9a917f] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex items-center gap-1.5 pl-3 text-[11px] tracking-[0.22em] uppercase text-[#1c1a16] hover:text-[#8e7142] transition-colors shrink-0"
                >
                  <span>JOIN</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </form>
            )}

            <div className="pt-3 flex flex-wrap gap-x-5 gap-y-2">
              {BRAND.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] tracking-[0.18em] uppercase text-[#9a917f] hover:text-[#1c1a16] transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (Exact Aurelle Layout) */}
        <div className="mt-16 pt-7 border-t border-[#ddd4c4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#9a917f]">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/returns" className="hover:text-[#1c1a16] transition-colors">
              Purity Guarantee
            </Link>
            <Link to="/size-guide" className="hover:text-[#1c1a16] transition-colors">
              Size Guide
            </Link>
            <Link to="/faq" className="hover:text-[#1c1a16] transition-colors">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-[#1c1a16] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
