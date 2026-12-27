import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { OUTSTANDING_FEATURES } from '../data/hnjData';
import { LUXURY_EASE } from './Reveal';

const FEATURE_META: Record<
  string,
  { tag: string; image: string; caption: string }
> = {
  '01': {
    tag: 'IN-HOUSE ATELIER',
    image: '/images/editorial/craft-atelier.png',
    caption: 'Hand-forged from raw 21K gold to final heirloom polish in Suha Bazar, Lahore.',
  },
  '02': {
    tag: 'TRADE & WHOLESALE',
    image: '/images/editorial/process-2-purpose.png',
    caption: 'Dependable pure gold variety and competitive wholesale supply across Pakistan.',
  },
  '03': {
    tag: 'FLAGSHIP SHOWROOM',
    image: '/images/editorial/process-1-heritage.png',
    caption: 'Dedicated 1:1 showroom guidance for bridal families and private collectors.',
  },
  '04': {
    tag: '84% GOLD BACK',
    image: '/images/catalogue/golden-heritage-bangles/1-hero.jpg',
    caption: 'Written 84% Pure Gold Back Guarantee backing the authenticity of every piece.',
  },
  '05': {
    tag: '0% MAKING CHARGES',
    image: '/images/catalogue/crimson-medallion-bridal-set/1-hero.jpg',
    caption: 'Zero making, polish, wastage, or labour charges — pay strictly for the pure gold.',
  },
};

export const OutstandingFeaturesSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeFeature = OUTSTANDING_FEATURES[activeIdx] ?? OUTSTANDING_FEATURES[0];
  const activeMeta = FEATURE_META[activeFeature.num] ?? FEATURE_META['01'];

  return (
    <section className="w-full min-h-screen bg-[#120e0b] text-white flex flex-col border-y border-white/10">
      {/* Edge-to-Edge Header Strip */}
      <div className="w-full px-6 sm:px-10 lg:px-14 py-7 lg:py-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#c5a880]">
            HAROON NADEEM JEWELLERS · STANDARDS
          </p>
          <h2 className="mt-1.5 font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.04] text-white">
            Outstanding Features
          </h2>
        </div>

        <Link
          to="/our-promise"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#c5a880] hover:text-white transition-colors self-start sm:self-end pb-1"
        >
          <span>Our Promise</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Edge-to-Edge Full-Bleed Split Interior */}
      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left Full-Bleed Live Crossfading Editorial Photograph */}
        <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full overflow-hidden bg-[#0c0a08] border-b lg:border-b-0 lg:border-r border-white/10">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeMeta.image}
              src={activeMeta.image}
              alt={activeFeature.title}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(18,14,11,0.14) 0%, rgba(18,14,11,0.22) 55%, rgba(18,14,11,0.92) 100%)',
            }}
          />

          <span className="absolute top-6 left-6 sm:left-10 border border-[#c5a880]/45 bg-[#120e0b]/75 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-medium tracking-[0.22em] uppercase text-[#c5a880]">
            {activeFeature.num} · {activeMeta.tag}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
            <p className="font-serif text-[30px] sm:text-[36px] leading-tight text-white">
              {activeFeature.title}
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#d6d3d1]/88 max-w-lg">
              {activeMeta.caption}
            </p>
          </div>
        </div>

        {/* Right Edge-to-Edge 5-Row Interactive Feature Stack */}
        <div className="lg:col-span-6 divide-y divide-white/10 flex flex-col justify-stretch bg-[#14100d]">
          {OUTSTANDING_FEATURES.map((feat, idx) => {
            const isActive = idx === activeIdx;
            const meta = FEATURE_META[feat.num] ?? FEATURE_META['01'];

            return (
              <button
                key={feat.num}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`w-full flex-1 flex flex-col justify-center text-left px-6 sm:px-10 lg:px-12 transition-colors duration-300 relative ${
                  isActive ? 'py-7 bg-white/[0.035]' : 'py-5 hover:bg-white/[0.018]'
                }`}
              >
                <span
                  className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-300 bg-[#c5a880] ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="flex items-center justify-between gap-4 w-full">
                  <div className="flex items-baseline gap-5 min-w-0">
                    <span
                      className={`font-serif text-[26px] leading-none transition-colors ${
                        isActive ? 'text-[#c5a880]' : 'text-white/30'
                      }`}
                    >
                      {feat.num}
                    </span>
                    <h3
                      className={`font-serif text-[25px] sm:text-[30px] leading-tight truncate transition-colors ${
                        isActive ? 'text-white' : 'text-white/75'
                      }`}
                    >
                      {feat.title}
                    </h3>
                  </div>

                  <span
                    className={`hidden sm:inline-block shrink-0 text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1 border transition-colors ${
                      isActive
                        ? 'border-[#c5a880]/60 text-[#c5a880] bg-[#c5a880]/10'
                        : 'border-white/12 text-white/35'
                    }`}
                  >
                    {meta.tag}
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pl-11 text-[14px] sm:text-[15px] leading-[1.72] text-[#d6d3d1]/90 max-w-2xl">
                        {feat.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
