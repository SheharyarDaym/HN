import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CRAFT_GUIDES_PRIMARY,
  CRAFT_GUIDES_SECONDARY,
  HNJ_BRAND,
  KEY_METRICS,
  PROMISE_HIGHLIGHTS,
} from '../data/hnjData';
import { BlurTextReveal, LUXURY_EASE, Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  const storyRef = useRef<HTMLDivElement>(null);

  // Progress goes 0 -> 1 as the crisp white curtain sheet sweeps up from the bottom
  // of the viewport to completely cover the pinned 100vh Our Promise hero
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'start start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 46,
    mass: 0.12,
  });

  // Pinned hero recedes gracefully in depth as the crisp white curtain sheet sweeps up over it
  const bgScale = useTransform(smooth, [0, 1], [1.02, 1.14]);
  const bgOpacity = useTransform(smooth, [0, 0.9], [0.42, 0.14]);
  const textY = useTransform(smooth, [0, 1], ['0%', '-16%']);
  const textScale = useTransform(smooth, [0, 1], [1, 0.92]);
  const textOpacity = useTransform(smooth, [0, 0.78], [1, 0.06]);
  const veilOpacity = useTransform(smooth, [0, 0.92], [0, 0.62]);

  return (
    <div className="relative bg-[#0c0a08] text-[#181514]">
      {/* ================================================================
          1. PINNED 100vh "OUR PROMISE" BACKDROP (TRUE CURTAIN REVEAL STAGE)
             Direct sticky sibling so it stays pinned at top:0 while the white
             curtain sheet sweeps smoothly up and over it!
         ================================================================ */}
      <section className="sticky top-0 z-10 h-screen w-full overflow-hidden bg-[#0c0a08] text-white flex flex-col justify-between pt-28 pb-10">
          <motion.img
            style={{ scale: bgScale, opacity: bgOpacity }}
            src="/images/editorial/heritage-banner.png"
            alt="Haroon Nadeem Jewellers Our Promise"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(197,168,128,0.12) 0%, rgba(12,10,8,0.62) 58%, rgba(12,10,8,0.94) 100%)',
            }}
          />

          {/* Progressive deepening veil as the white sheet rises */}
          <motion.div
            style={{ opacity: veilOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />

          {/* Centered Luxury Editorial Typography */}
          <motion.div
            style={{ y: textY, scale: textScale, opacity: textOpacity }}
            className="relative z-10 flex-1 flex flex-col items-center justify-center mx-auto max-w-[1060px] px-6 sm:px-10 text-center will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="flex flex-col items-center"
            >
              <div className="flex items-center gap-4 mb-7">
                <span className="h-[1px] w-10 bg-[#c5a880]/60" />
                <p className="text-[11px] font-medium tracking-[0.34em] uppercase text-[#c5a880]">
                  OUR PROMISE
                </p>
                <span className="h-[1px] w-10 bg-[#c5a880]/60" />
              </div>

              <h1 className="font-serif text-[46px] sm:text-[66px] lg:text-[82px] font-light leading-[1.04] tracking-[-0.02em] text-white">
                We Promise Jewellery
                <br />
                <span className="italic font-normal text-[#e9d7bc]">Defined by Purity,</span>
                <br />
                Craftsmanship &amp; Transparency.
              </h1>

              <p className="mt-8 mx-auto max-w-2xl text-[15px] sm:text-[17px] font-light leading-[1.8] text-[#e7e2da]/85">
                {HNJ_BRAND.promiseCopy}
              </p>
            </motion.div>
          </motion.div>

          {/* Bottom Quiet-Luxury Assurance Strip + Scroll Cue */}
          <motion.div
            style={{ opacity: textOpacity }}
            className="relative z-10 mx-auto w-full max-w-[1360px] px-6 sm:px-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#c5a880]/90">
              <span>84% Pure Gold Back Guarantee</span>
              <span className="text-white/25">·</span>
              <span>Zero Making Charges</span>
              <span className="text-white/25">·</span>
              <span>15 Years of Excellence</span>
            </div>

            <button
              type="button"
              onClick={() => storyRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-white/75 hover:text-white transition-colors"
            >
              <span>Discover</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.5} />
            </button>
          </motion.div>
      </section>

      {/* ================================================================
          2. RISING CURTAIN SHEET (z-20) — Sweeps Smoothly Up Over the Pinned Hero
         ================================================================ */}
      <div
        ref={storyRef}
        className="relative z-20 bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-32px_90px_rgba(0,0,0,0.55)] overflow-hidden"
      >
        {/* Subtle Champagne-Gold Top Architectural Accent Handle */}
        <div className="flex justify-center pt-5">
          <span className="h-[2px] w-14 rounded-full bg-[#c5a880]/55" />
        </div>

        {/* STORY + OUR STANDARDS & WHAT GUIDES US (Verbatim HNJ Copy) */}
        <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="label-kicker text-[#8a847c]">{HNJ_BRAND.aboutBadge}</p>
              <BlurTextReveal
                text={HNJ_BRAND.aboutHeading}
                className="heading-section text-[38px] sm:text-[48px] text-[#181514]"
              />
              <p className="text-[15px] leading-[1.8] text-[#474744]">{HNJ_BRAND.aboutCopy}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#d6d3d1]">
                <div>
                  <p className="label-kicker text-[#c5a880] mb-3.5">OUR STANDARDS</p>
                  <ul className="space-y-3 text-[14px] text-[#181514]">
                    {CRAFT_GUIDES_PRIMARY.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#c5a880] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label-kicker text-[#c5a880] mb-3.5">WHAT GUIDES US</p>
                  <ul className="space-y-3 text-[14px] text-[#181514]">
                    {CRAFT_GUIDES_SECONDARY.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#c5a880] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#181514]">
                <img
                  src="/images/editorial/bridal-portrait.png"
                  alt="Haroon Nadeem Jewellers pure gold heritage"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* KEY METRICS — Verbatim "Defined By Trust, Not Just Numbers." */}
        <section className="bg-[#f5f3f0] border-t border-[#d6d3d1]/75 py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 space-y-12">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="label-kicker text-[#c5a880]">KEY METRICS</p>
                <BlurTextReveal
                  text={HNJ_BRAND.metricsHeading}
                  className="heading-section text-[38px] sm:text-[50px] text-[#181514]"
                />
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-[#474744] lg:text-right">
                {HNJ_BRAND.metricsSubcopy}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {KEY_METRICS.map((m, idx) => (
                <Reveal
                  key={m.label}
                  delay={idx * 0.08}
                  className="rounded-2xl bg-white border border-[#d6d3d1] p-8 space-y-3"
                >
                  <p className="font-serif text-[54px] leading-none text-[#181514]">{m.value}</p>
                  <p className="text-[14px] leading-relaxed text-[#474744]">{m.label}</p>
                </Reveal>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROMISE_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-[#120e0b] text-[#f5f3f0] px-6 py-4 text-center text-[13px] tracking-[0.08em] uppercase"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="pt-6 text-center">
              <Link to="/catalogue" className="pill-dark">
                <span>EXPLORE CATALOGUE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
