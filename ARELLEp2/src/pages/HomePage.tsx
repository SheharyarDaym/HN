import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  CATALOGUE_PRODUCTS,
  CATEGORIES,
  CRAFT_GUIDES_PRIMARY,
  HNJ_BRAND,
  MODEL_SHOOTS,
} from '../data/hnjData';
import { ProductCard } from '../components/ProductCard';
import { CategoryHelix3D } from '../components/CategoryHelix3D';
import { OutstandingFeaturesSection } from '../components/OutstandingFeaturesSection';
import { StickyProcessShowcase } from '../components/StickyProcessShowcase';
import { ModelCoverflowSection } from '../components/ModelCoverflowSection';
import { BlurTextReveal, LUXURY_EASE, Reveal } from '../components/Reveal';

export const HomePage: React.FC = () => {
  const [homeCategory, setHomeCategory] = useState<string>('All');
  const [heroMode, setHeroMode] = useState<'video' | 'heritage'>('video');
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Smooth aurelle.framer.ai hero parallax & fade on scroll
  const heroBgY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroBgScale = useTransform(heroProgress, [0, 1], [1.02, 1.12]);
  const heroContentY = useTransform(heroProgress, [0, 1], ['0%', '14%']);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.25]);

  const previewProducts = useMemo(() => {
    if (homeCategory === 'All') {
      return CATEGORIES.map(
        (cat) => CATALOGUE_PRODUCTS.find((p) => p.category === cat.name)!
      ).filter(Boolean);
    }
    return CATALOGUE_PRODUCTS.filter((p) => p.category === homeCategory);
  }, [homeCategory]);

  return (
    <div className="bg-white text-[#181514]">
      {/* ================================================================
          1. HERO SECTION — Clean Minimalist Image 2 Layout & Placement
             Starts on HNJ Opening Film; subtle scroll control reveals Heritage Image
         ================================================================ */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[640px] max-h-[980px] w-full overflow-hidden bg-[#0c0c0c] text-white flex flex-col justify-center"
      >
        {/* Background Layer: Crossfades between HNJ Opening Film & Dark-Slate Heritage Image */}
        <AnimatePresence mode="wait">
          {heroMode === 'video' ? (
            <motion.div
              key="hero-video-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              style={{ y: heroBgY, scale: heroBgScale }}
              className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
            >
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/media/hero-poster.webp"
                aria-hidden="true"
              >
                <source src="/media/hero.webm" type="video/webm" />
                <source src="/media/hero.mp4" type="video/mp4" />
              </video>
            </motion.div>
          ) : (
            <motion.img
              key="hero-heritage-layer"
              style={{ y: heroBgY, scale: heroBgScale }}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 0.9, scale: 1.01 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
              src="/images/editorial/heritage-banner.png"
              alt="Haroon Nadeem Jewellers pure gold heritage collection"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
            />
          )}
        </AnimatePresence>

        {/* Subtle Directional Editorial Scrim (Clean Left Contrast like Image 2) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(12,10,8,0.74) 0%, rgba(12,10,8,0.42) 48%, rgba(12,10,8,0.18) 100%), linear-gradient(180deg, rgba(12,10,8,0.42) 0%, transparent 32%, rgba(12,10,8,0.58) 100%)',
          }}
        />

        {/* Exact Image 2 Placement: Calm Left-Aligned Editorial Block Only */}
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-14 pt-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="max-w-xl"
          >
            <p className="text-[11px] font-normal tracking-[0.26em] uppercase text-white/80 mb-5">
              THE HAROON NADEEM COLLECTION
            </p>

            <h1 className="font-serif text-[54px] sm:text-[68px] lg:text-[82px] font-light leading-[1.04] tracking-[-0.015em] text-white">
              Pure gold,
              <br />
              <span className="font-light text-[#f5f3f0]">crafted for life.</span>
            </h1>

            <p className="mt-5 text-[14px] sm:text-[15px] leading-relaxed text-white/82 font-light">
              Bangles, necklaces, rings, and diamonds — handcrafted in Lahore.
            </p>

            <div className="mt-9">
              <Link
                to="/catalogue"
                className="inline-flex items-center justify-center border border-white/75 bg-transparent px-8 py-4 text-[11px] font-normal tracking-[0.24em] uppercase text-white hover:bg-white hover:text-[#120e0b] transition-colors duration-300"
              >
                EXPLORE THE CATALOGUE
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Minimal Unobtrusive Bottom Scroll / Slide Switcher */}
        <div className="absolute inset-x-0 bottom-8 z-20 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setHeroMode('video')}
              aria-label="Opening Film"
              className={`h-2 rounded-full transition-all duration-300 ${
                heroMode === 'video' ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
            <button
              type="button"
              onClick={() => setHeroMode('heritage')}
              aria-label="Heritage Image View"
              className={`h-2 rounded-full transition-all duration-300 ${
                heroMode === 'heritage' ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (heroMode === 'video') {
                setHeroMode('heritage');
              } else {
                aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 text-[11px] font-normal tracking-[0.24em] uppercase text-white/80 hover:text-white transition-colors"
          >
            <span>{heroMode === 'video' ? 'Scroll' : 'Explore'}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.5} />
          </button>
        </div>
      </section>

      {/* ================================================================
          2. ABOUT / BRAND STORY — Verbatim HNJ Copy in 3-Column Collage
         ================================================================ */}
      <section ref={aboutRef} className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="max-w-4xl mb-14 lg:mb-16">
          <p className="label-kicker text-[#8a847c] mb-4">{HNJ_BRAND.aboutBadge}</p>
          <BlurTextReveal
            text={HNJ_BRAND.aboutHeading}
            className="heading-section text-[40px] sm:text-[54px] lg:text-[66px] text-[#181514]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal className="lg:col-span-4">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#f5f3f0]">
              <img
                src="/images/editorial/craft-atelier.png"
                alt="Haroon Nadeem Jewellers pure gold craftsmanship"
                loading="lazy"
                className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="lg:col-span-4 flex flex-col justify-between space-y-7 lg:px-2"
          >
            <div className="inline-flex items-baseline gap-4 border-b border-[#d6d3d1] pb-6">
              <span className="font-serif text-[64px] leading-none text-[#181514]">84%</span>
              <div>
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#c5a880]">
                  Pure Gold Back Guarantee
                </p>
                <p className="text-[13px] text-[#777774] mt-0.5">
                  Transparency, purity &amp; lasting trust
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[15px] leading-[1.75] text-[#474744]">{HNJ_BRAND.aboutCopy}</p>
              <ul className="space-y-2 pt-2">
                {CRAFT_GUIDES_PRIMARY.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14px] text-[#181514]">
                    <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0" strokeWidth={1.6} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link to="/our-promise" className="pill-dark">
                <span>OUR PROMISE</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.18} className="lg:col-span-4">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#181514]">
              <img
                src="/images/editorial/bridal-portrait.png"
                alt="Heirloom 21K gold bridal jewellery"
                loading="lazy"
                className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          3. MODEL SHOOT SERIES — Directly Above Our Collections
         ================================================================ */}
      <section className="bg-[#f5f3f0] border-y border-[#d6d3d1]/70 py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="max-w-2xl space-y-3">
              <p className="label-kicker text-[#c5a880]">SHOWCASE · EDITORIAL SHOOTS</p>
              <BlurTextReveal
                text={HNJ_BRAND.shootsHeading}
                className="heading-section text-[38px] sm:text-[50px] lg:text-[58px] text-[#181514]"
              />
              <p className="text-[15px] leading-relaxed text-[#474744]">
                {HNJ_BRAND.shootsIntro}
              </p>
            </div>
            <Link to="/shoots" className="pill-dark self-start md:self-end shrink-0">
              <span>ALL MODEL SHOOTS</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MODEL_SHOOTS.map((shoot, idx) => (
              <Reveal key={shoot.seriesId} delay={idx * 0.08}>
                <Link
                  to={`/shoots/${shoot.seriesId}`}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden border border-[#d6d3d1]/85 bg-white hover:border-[#181514] hover:shadow-lg transition-all duration-500"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#181514]">
                    <img
                      src={shoot.coverImage}
                      alt={`${shoot.modelName} editorial shoot for Haroon Nadeem Jewellers`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/88 via-[#0c0c0c]/15 to-transparent" />

                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#181514]/78 backdrop-blur-md px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#c5a880]">
                      0{idx + 1} · {shoot.galleryCount} Photos
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-white flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">
                          Campaign Series
                        </p>
                        <h3 className="font-serif text-[28px] leading-tight text-white">
                          {shoot.modelName}
                        </h3>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm group-hover:bg-[#c5a880] group-hover:text-[#0c0c0c] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-[13px] leading-relaxed text-[#474744] line-clamp-3">
                      {shoot.description}
                    </p>
                    <p className="mt-4 pt-3 border-t border-[#d6d3d1]/60 text-[11px] font-medium uppercase tracking-[0.18em] text-[#181514] group-hover:text-[#c5a880] transition-colors">
                      View Gallery →
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. OUR COLLECTIONS — Exact Image 1 Scroll-Driven 3D Rotating Helix Carousel!
         ================================================================ */}
      <CategoryHelix3D />

      {/* ================================================================
          5. OUTSTANDING FEATURES — Haute-Joaillerie Sticky Split Editorial Showcase
         ================================================================ */}
      <OutstandingFeaturesSection />

      {/* ================================================================
          6. INTERACTIVE CATALOGUE PREVIEW — All 8 Categories + Multi-Angle Cards
             (Positioned Directly Before HAROON NADEEM ATELIER / Built with Purpose)
         ================================================================ */}
      <section className="bg-[#f5f3f0]/75 border-y border-[#d6d3d1]/70 py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="label-kicker text-[#8a847c]">CATALOGUE</p>
              <h2 className="heading-section text-[38px] sm:text-[50px] text-[#181514]">
                Curated Creations Across All 8 Categories
              </h2>
            </div>
            <Link to="/catalogue" className="pill-dark self-start md:self-end shrink-0">
              <span>VIEW ALL 24 PIECES</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </Link>
          </Reveal>

          <div className="flex flex-wrap items-center gap-2.5 mb-12">
            <button
              type="button"
              onClick={() => setHomeCategory('All')}
              className={`rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
                homeCategory === 'All'
                  ? 'bg-[#181514] text-white'
                  : 'bg-white border border-[#d6d3d1] text-[#474744] hover:border-[#181514]'
              }`}
            >
              All Highlights
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setHomeCategory(cat.name)}
                className={`rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
                  homeCategory === cat.name
                    ? 'bg-[#181514] text-white'
                    : 'bg-white border border-[#d6d3d1] text-[#474744] hover:border-[#181514]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {previewProducts.map((item, idx) => (
              <ProductCard key={item.slug} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. HAROON NADEEM ATELIER — Sticky Full-Bleed Scroll-Reveal Process Showcase
         ================================================================ */}
      <StickyProcessShowcase />

      {/* ================================================================
          8. 3D COVERFLOW MODEL SHOWCASE RIGHT ABOVE FOOTER (Exact Image 4!)
         ================================================================ */}
      <ModelCoverflowSection />
    </div>
  );
};
