import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Reveal } from './Reveal';

export const CtaBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <section className="relative overflow-hidden bg-[#181514] text-white">
      <img
        src="/images/editorial/heritage-banner.png"
        alt="Haroon Nadeem Jewellers 21K pure gold bridal collar on dark slate"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#181514]/70 to-[#0c0c0c]/80" />

      <div className="relative z-10 mx-auto max-w-[1000px] px-5 sm:px-8 py-24 lg:py-32 text-center">
        <Reveal className="space-y-6">
          <p className="label-kicker text-[#c5a880]">PRIVATE ATELIER DISPATCH</p>
          <h2 className="heading-section text-[42px] sm:text-[56px] lg:text-[66px] text-white">
            Find The Piece That Tells Your Story
          </h2>
          <p className="mx-auto max-w-xl text-[15px] sm:text-[16px] leading-relaxed text-[#d6d3d1]/80">
            Every Haroon Nadeem Jewellers creation is designed to capture meaningful moments and
            become a timeless part of your family journey — handcrafted in 21K pure gold with zero
            making charges.
          </p>

          <div className="pt-4 max-w-md mx-auto">
            {joined ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c5a880]/50 bg-[#c5a880]/15 px-6 py-3.5 text-[13px] text-[#c5a880]">
                <Check className="w-4 h-4" />
                <span>Welcome to the Haroon Nadeem Private Circle.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-2xl sm:rounded-full border border-white/20 bg-white/8 p-1.5 backdrop-blur-md focus-within:border-[#c5a880] transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 bg-transparent px-4 py-2.5 text-[14px] text-white placeholder:text-white/50 focus:outline-none"
                />
                <button type="submit" className="pill-light shrink-0 !py-3 !px-7">
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
