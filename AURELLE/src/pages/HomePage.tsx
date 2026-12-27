import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  BRAND,
  CATEGORIES,
  OUTSTANDING_FEATURES,
  PRODUCTS,
  PROMISE_METRICS,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { AURELLE_EASE, FadeReveal, ImageReveal } from '../components/MotionPrimitives';

export const HomePage: React.FC = () => {
  const spotlightProduct = PRODUCTS.find((p) => p.isSpotlight) ?? PRODUCTS[0];
  // Aurelle's exact 4-column single-row "New this season" showcase with freshly generated studio pieces
  const signatureSkus = ['HNJ-NEC-004', 'HNJ-BAN-003', 'HNJ-RIN-007', 'HNJ-NEC-006'];
  const signaturePieces = signatureSkus
    .map((sku) => PRODUCTS.find((p) => p.sku === sku))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

  return (
    <div className="bg-[#fcfaf5] text-[#1c1a16]">
      {/* ================================================================
          1. HERO SECTION — Aurelle Editorial Composition + Exact HNJ Hero Video
         ================================================================ */}
      <section className="relative w-full h-[88vh] min-h-[620px] max-h-[960px] overflow-hidden bg-[#141414]">
        {/* Exact Opening Hero Video from haroonnadeemjewellers.com */}
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-[1.01]"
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

        {/* Quiet-Luxury Architectural Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 20, 20, 0.34) 0%, rgba(20, 20, 20, 0.42) 52%, rgba(20, 20, 20, 0.72) 100%)',
          }}
        />

        {/* Aurelle Hero Typography & CTA Placement */}
        <div className="relative z-10 h-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col justify-end pb-14 sm:pb-20 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: AURELLE_EASE }}
            className="max-w-2xl"
          >
            <p className="eyebrow-light mb-5">THE HAROON NADEEM COLLECTION · LAHORE</p>

            <h1 className="font-serif text-[52px] sm:text-[70px] lg:text-[88px] font-light leading-[0.98] tracking-[-0.02em] text-[#fcfaf5]">
              Pure gold,
              <br />
              <span className="italic font-light text-[#f7f3eb]">worn your way.</span>
            </h1>

            <p className="mt-6 max-w-lg text-[15px] sm:text-[16px] leading-[1.65] tracking-[0.02em] text-[#f7f3eb]/85 font-light">
              Bangles, necklaces, rings, earrings, chains, and diamonds — handcrafted in 21K pure
              gold in Suha Bazar, Lahore with zero making charges.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 bg-[#fcfaf5] px-8 py-4 text-[11px] font-normal tracking-[0.25em] uppercase text-[#1c1a16] hover:bg-[#efe8dc] transition-colors duration-300"
              >
                <span>SHOP THE COLLECTION</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>

              <Link
                to="/our-craft"
                className="link-editorial text-[#fcfaf5] border-[#fcfaf5]/70"
              >
                <span>84% GOLD BACK GUARANTEE</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          2. SHOP BY CATEGORY — Exact Aurelle 4-Column Category Grid (All 8 HNJ Categories)
         ================================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <FadeReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 lg:mb-14">
          <div>
            <p className="eyebrow mb-3">SHOP BY CATEGORY</p>
            <h2 className="font-serif text-[38px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.02em] text-[#1c1a16]">
              Eight expressions of pure gold
            </h2>
          </div>
          <Link to="/shop" className="link-editorial text-[#1c1a16] self-start sm:self-end">
            <span>VIEW FULL CATALOGUE</span>
          </Link>
        </FadeReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-7 lg:gap-y-12">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, delay: (idx % 4) * 0.08, ease: AURELLE_EASE }}
            >
              <Link to={`/categories/${category.slug}`} className="group block">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4]/70">
                  <img
                    src={category.coverImage}
                    alt={category.displayTitle}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-[11px] sm:text-[12px] tracking-[0.24em] uppercase text-[#1c1a16] group-hover:text-[#8e7142] transition-colors">
                    {category.name}
                  </p>
                  <span className="text-[11px] tracking-[0.14em] text-[#9a917f] group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================================
          3. SPOTLIGHT PIECE — Exact Aurelle Asymmetrical Editorial Split
             (Matches Aurelle's "Duet Stacking Ring" Spotlight Section)
         ================================================================ */}
      <section className="bg-[#f7f3eb] border-y border-[#ddd4c4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <ImageReveal className="lg:col-span-6">
              <Link
                to={`/product/${spotlightProduct.id}`}
                className="group block aspect-[4/5] w-full overflow-hidden bg-[#efe8dc] border border-[#ddd4c4]"
              >
                <img
                  src={spotlightProduct.image}
                  alt={spotlightProduct.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              </Link>
            </ImageReveal>

            <FadeReveal delay={0.12} className="lg:col-span-6 lg:pl-6 max-w-xl">
              <p className="eyebrow mb-4">
                {spotlightProduct.sku} · {spotlightProduct.karat}
                {spotlightProduct.weight ? ` · ${spotlightProduct.weight}` : ''}
              </p>

              <h2 className="font-serif text-[44px] sm:text-[54px] lg:text-[60px] leading-[1.02] tracking-[-0.02em] text-[#1c1a16]">
                {spotlightProduct.title}
              </h2>

              <p className="mt-6 text-[15px] leading-[1.7] tracking-[0.02em] text-[#6f675a]">
                {spotlightProduct.description}
              </p>

              <div className="mt-8 pt-6 border-t border-[#ddd4c4] grid grid-cols-2 gap-6">
                <div>
                  <p className="eyebrow mb-1">VALUE PROMISE</p>
                  <p className="font-serif text-[20px] text-[#1c1a16]">Zero Making Charges</p>
                </div>
                <div>
                  <p className="eyebrow mb-1">PURITY ASSURANCE</p>
                  <p className="font-serif text-[20px] text-[#1c1a16]">84% Gold Back</p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  to={`/product/${spotlightProduct.id}`}
                  className="link-editorial text-[#1c1a16]"
                >
                  <span>DISCOVER THE PIECE</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. SIGNATURE PIECES — Exact Aurelle "NEW ARRIVALS / New this season" 4-Col Grid
         ================================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <FadeReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 lg:mb-14">
          <div>
            <p className="eyebrow mb-3">SIGNATURE CATALOGUE</p>
            <h3 className="font-serif text-[38px] sm:text-[44px] leading-[1.12] text-[#1c1a16]">
              New this season
            </h3>
          </div>
          <Link to="/shop" className="link-editorial text-[#1c1a16] self-start sm:self-end">
            <span>VIEW ALL PIECES</span>
          </Link>
        </FadeReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {signaturePieces.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* ================================================================
          5. OUR CRAFT — Exact Aurelle 50/50 Editorial Split ("Patience, set in gold")
         ================================================================ */}
      <section className="bg-[#efe8dc]/55 border-t border-[#ddd4c4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeReveal className="lg:col-span-5 space-y-6">
              <p className="eyebrow">OUR CRAFT & PROMISE</p>
              <h2 className="font-serif text-[46px] sm:text-[56px] lg:text-[62px] leading-[0.98] tracking-[-0.025em] text-[#1c1a16]">
                Patience, set in
                <br />
                <span className="italic">pure gold.</span>
              </h2>
              <p className="text-[15px] leading-[1.7] tracking-[0.02em] text-[#6f675a]">
                Every piece we create reflects our pursuit of beauty — from pure raw gold to the
                finest finish. Manufactured directly in our Lahore workshop with no making, polish,
                wastage, or labour charges, and backed by our 84% Pure Gold Back Guarantee.
              </p>

              {/* Key HNJ Metrics Strip */}
              <div className="pt-6 border-t border-[#ddd4c4] grid grid-cols-2 gap-y-6 gap-x-8">
                {PROMISE_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-serif text-[36px] leading-none text-[#1c1a16]">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-snug text-[#6f675a]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link to="/our-craft" className="link-editorial text-[#1c1a16]">
                  <span>DISCOVER OUR CRAFT</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </FadeReveal>

            {/* Dual Editorial Image Composition (Matching Aurelle's layered Craft visuals) */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 items-end">
              <ImageReveal className="col-span-7">
                <div className="aspect-[4/5] overflow-hidden bg-[#1c1a16] border border-[#ddd4c4]">
                  <img
                    src="/images/editorial/craft-atelier.png"
                    alt="Master goldsmith crafting 21K gold filigree at Haroon Nadeem Jewellers"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
              <ImageReveal delay={0.14} className="col-span-5">
                <div className="aspect-[3/4] overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4]">
                  <img
                    src="/images/editorial/everyday-gold.png"
                    alt="Sunlit 21K pure gold chains and cuffs on travertine"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          6. FULL-BLEED EDITORIAL BANNER — Exact Aurelle "Worn often. Loved longer."
         ================================================================ */}
      <section className="relative w-full min-h-[460px] lg:min-h-[560px] flex items-center justify-center overflow-hidden bg-[#141414]">
        <img
          src="/images/editorial/heritage-banner.png"
          alt="Heirloom 21K pure gold bridal collar and jhumkas on dark slate"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-[#141414]/45 to-[#141414]/55" />

        <FadeReveal className="relative z-10 mx-auto max-w-4xl px-5 text-center space-y-6">
          <p className="eyebrow-light">SUHA BAZAR, RANG MAHAL · EST. LAHORE</p>
          <h2 className="font-serif text-[46px] sm:text-[62px] lg:text-[74px] font-light leading-[1.02] tracking-[-0.02em] text-[#fcfaf5]">
            Worn often. <span className="italic">Kept for generations.</span>
          </h2>
          <div className="pt-3">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 border border-[#fcfaf5]/70 px-8 py-3.5 text-[11px] tracking-[0.24em] uppercase text-[#fcfaf5] hover:bg-[#fcfaf5] hover:text-[#1c1a16] transition-colors duration-300"
            >
              <span>EXPLORE COLLECTIONS</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </FadeReveal>
      </section>

      {/* ================================================================
          7. FIVE PILLARS OF HAROON NADEEM — Architectural Hairline Grid
         ================================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
        <FadeReveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow mb-3">THE HOUSE STANDARDS</p>
          <h2 className="font-serif text-[36px] sm:text-[46px] leading-[1.1] text-[#1c1a16]">
            Defined by purity, craftsmanship, and transparency.
          </h2>
        </FadeReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#ddd4c4]">
          {OUTSTANDING_FEATURES.slice(0, 3).map((feat, idx) => (
            <FadeReveal
              key={feat.title}
              delay={idx * 0.08}
              className="p-8 lg:p-10 border-r border-b border-[#ddd4c4] bg-[#fcfaf5] flex flex-col justify-between"
            >
              <div>
                <p className="eyebrow text-[#8e7142] mb-4">{feat.numeral}</p>
                <h3 className="font-serif text-[27px] leading-[1.18] text-[#1c1a16]">
                  {feat.title}
                </h3>
              </div>
              <p className="mt-6 text-[14px] leading-[1.7] text-[#6f675a]">{feat.content}</p>
            </FadeReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-l border-[#ddd4c4]">
          {OUTSTANDING_FEATURES.slice(3).map((feat, idx) => (
            <FadeReveal
              key={feat.title}
              delay={idx * 0.08}
              className="p-8 lg:p-10 border-r border-b border-[#ddd4c4] bg-[#f7f3eb]/65 flex flex-col justify-between"
            >
              <div>
                <p className="eyebrow text-[#8e7142] mb-4">{feat.numeral}</p>
                <h3 className="font-serif text-[27px] leading-[1.18] text-[#1c1a16]">
                  {feat.title}
                </h3>
              </div>
              <p className="mt-6 text-[14px] leading-[1.7] text-[#6f675a]">{feat.content}</p>
            </FadeReveal>
          ))}
        </div>
      </section>

      {/* ================================================================
          8. THE JOURNAL / PROMISE QUOTE BAND — Exact Aurelle Press Quote Band
         ================================================================ */}
      <section className="bg-[#f7f3eb] border-t border-[#ddd4c4]">
        <FadeReveal className="mx-auto max-w-3xl px-5 sm:px-8 py-20 lg:py-24 text-center space-y-5">
          <p className="eyebrow">THE HAROON NADEEM PROMISE</p>
          <h4 className="font-serif italic text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.24] text-[#1c1a16]">
            “Simply pay the price of the gold — with no making, polish, wastage, or labour charges.”
          </h4>
          <p className="eyebrow-dark pt-2">
            — {BRAND.name.toUpperCase()} · {BRAND.shortAddress.toUpperCase()}
          </p>
        </FadeReveal>
      </section>
    </div>
  );
};
