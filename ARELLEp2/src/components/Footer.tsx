import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { CATEGORIES, HNJ_BRAND } from '../data/hnjData';
import { Reveal } from './Reveal';

/**
 * Exact replication of Image 3:
 * Unified seamless dark editorial footer where a warm close-up jewelry portrait
 * ("Find The Piece That Tells Your Story" + sharp outline email input + crisp white SUBSCRIBE)
 * melts effortlessly into the 4-column structured luxury footer below.
 */
export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#120e0b] text-white">
      {/* ================================================================
          UPPER SEAMLESS EDITORIAL PORTRAIT CTA (Exact Image 3)
         ================================================================ */}
      <div className="relative w-full min-h-[540px] lg:min-h-[620px] flex items-center justify-center overflow-hidden">
        {/* Background Editorial Portrait Wearing Haroon Nadeem Heirloom Necklace */}
        <img
          src="/images/editorial/footer-portrait.png"
          alt="Model wearing Haroon Nadeem Jewellers heirloom bridal necklace"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
        />

        {/* Seamless Image 3 Gradient Scrim Melting Directly Into #120e0b Footer Below */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,14,11,0.38) 0%, rgba(18,14,11,0.44) 48%, rgba(18,14,11,0.82) 82%, #120e0b 100%)',
          }}
        />

        {/* Centered Headline + Rectangular Outline Input & White SUBSCRIBE Button */}
        <Reveal className="relative z-10 mx-auto max-w-[780px] px-5 sm:px-8 py-20 text-center space-y-7">
          <h2 className="heading-section text-[42px] sm:text-[56px] lg:text-[66px] leading-[1.05] text-white drop-shadow-md">
            Find The Piece That Tells
            <br />
            Your Story
          </h2>

          <div className="mx-auto max-w-[520px]">
            {joined ? (
              <div className="inline-flex items-center gap-2.5 border border-[#c5a880]/60 bg-[#120e0b]/70 backdrop-blur-md px-6 py-3.5 text-[13px] text-[#c5a880]">
                <Check className="w-4 h-4" />
                <span>Thank you for joining the Haroon Nadeem Jewellers private list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch justify-center gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  aria-label="Enter email address"
                  className="flex-1 border border-white/65 bg-black/25 backdrop-blur-sm px-4 py-3.5 text-[14px] text-white placeholder:text-white/75 focus:border-white focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="bg-white text-[#120e0b] px-9 py-3.5 text-[12px] font-medium tracking-[0.16em] uppercase hover:bg-[#c5a880] hover:text-[#120e0b] transition-colors shrink-0"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>

          <p className="mx-auto max-w-lg text-[13px] sm:text-[14px] leading-relaxed text-white/85">
            Every Haroon Nadeem Jewellers creation is designed to capture meaningful moments and
            become a timeless part of your journey. Handcrafted pure gold jewellery that lasts.
          </p>
        </Reveal>
      </div>

      {/* ================================================================
          LOWER 4-COLUMN STRUCTURED FOOTER (Melting Seamlessly on #120e0b)
         ================================================================ */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-10 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-[28px] font-normal tracking-[0.14em] text-white">
                {HNJ_BRAND.wordmark}
              </span>
              <span className="block text-[10px] tracking-[0.26em] uppercase text-[#c5a880] mt-1">
                {HNJ_BRAND.subtitle}
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-[#a8a199] max-w-sm">
              {HNJ_BRAND.metaDescription}
            </p>
            <div className="pt-2 space-y-1 text-[13px] text-[#8a847c]">
              {HNJ_BRAND.hours.map((h) => (
                <p key={h.day}>
                  <span className="text-[#d6d3d1]">{h.day}:</span> {h.time}
                </p>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-[14px] font-medium text-white">Quick Links</p>
            <ul className="space-y-3 text-[14px] text-[#a8a199]">
              <li>
                <Link to="/" className="hover:text-[#c5a880] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/catalogue" className="hover:text-[#c5a880] transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link to="/shoots" className="hover:text-[#c5a880] transition-colors">
                  Shoots
                </Link>
              </li>
              <li>
                <Link to="/our-promise" className="hover:text-[#c5a880] transition-colors">
                  Our Promise
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#c5a880] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Catalogue Categories */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[14px] font-medium text-white">Catalogue</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-[14px] text-[#a8a199]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/catalogue?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-[#c5a880] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location / Phone / Email */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <p className="text-[13px] font-medium text-white mb-1.5">Location</p>
              <p className="text-[14px] leading-relaxed text-[#a8a199]">{HNJ_BRAND.location}</p>
            </div>
            <div>
              <p className="text-[13px] font-medium text-white mb-1.5">Phone Number</p>
              <p className="text-[14px] text-[#a8a199]">
                <a href={HNJ_BRAND.phoneHref} className="hover:text-[#c5a880] transition-colors">
                  {HNJ_BRAND.phone}
                </a>
                <br />
                WhatsApp: {HNJ_BRAND.whatsapp}
              </p>
            </div>
            <div>
              <p className="text-[13px] font-medium text-white mb-1.5">Email</p>
              <a
                href={`mailto:${HNJ_BRAND.email}`}
                className="text-[14px] text-[#a8a199] hover:text-[#c5a880] transition-colors"
              >
                {HNJ_BRAND.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Socials */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#8a847c]">
          <p>© {new Date().getFullYear()} {HNJ_BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {HNJ_BRAND.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#c5a880] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
