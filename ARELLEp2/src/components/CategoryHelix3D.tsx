import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, HNJ_BRAND } from '../data/hnjData';
import { BlurTextReveal } from './Reveal';

/**
 * Fixed non-overlapping 3D Scroll-Rotating Helical Carousel (Image 1):
 * - Isolated overflow-hidden 3D stage cleanly between top heading & bottom caption
 *   so cards can NEVER overlap the title or footer text.
 * - Widened 3D radius (560px) with 360x245 cards (440px arc spacing > 360px card width)
 *   so adjacent cards NEVER slice or clip through each other.
 * - backfaceVisibility: hidden + angular visibility fade so rear/mirrored cards vanish cleanly.
 */
export const CategoryHelix3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [smoothVal, setSmoothVal] = useState(0);

  const count = CATEGORIES.length; // 8 real categories
  const angleStep = 45; // 45deg spacing -> 560 * 0.785 = 440px arc distance > 360px card width
  const verticalStep = 95; // gentle clean vertical spiral step
  const radiusDesktop = 560;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Exact aurelle.framer.ai spring constants ({ stiffness: 500, damping: 50, mass: 0.1 })
  // paired with global Lenis inertia smooth scrolling for crisp, liquid 3D helix response
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 500,
    damping: 50,
    mass: 0.1,
  });

  const totalRotation = (count - 1) * angleStep;
  const totalRise = (count - 1) * verticalStep;

  const rotateY = useTransform(smoothProgress, [0, 1], [0, -totalRotation]);
  const translateY = useTransform(smoothProgress, [0, 1], [0, -totalRise]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setSmoothVal(latest * (count - 1));
  });

  const activeIndex = Math.min(count - 1, Math.max(0, Math.round(smoothVal)));
  const activeCategory = CATEGORIES[activeIndex] ?? CATEGORIES[0];

  return (
    <section
      ref={containerRef}
      className="relative bg-white text-[#181514]"
      style={{ height: `${count * 52}vh` }}
    >
      {/* Sticky Full-Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col">
        {/* TOP HEADER ZONE — Solid white z-30 band so 3D cards NEVER touch the title */}
        <div className="relative z-30 bg-white pt-24 pb-5 sm:pt-28 sm:pb-6 px-5 sm:px-8 text-center">
          <div className="mx-auto max-w-[860px]">
            <p className="label-kicker text-[#c5a880] mb-2.5">OUR COLLECTIONS</p>
            <BlurTextReveal
              text={HNJ_BRAND.catalogueHeading}
              className="heading-section text-[28px] sm:text-[38px] lg:text-[46px] text-[#777774]"
            />
          </div>
        </div>

        {/* ISOLATED CENTER 3D STAGE — overflow-hidden guarantees zero overlap outside stage */}
        <div
          className="relative flex-1 w-full overflow-hidden flex items-center justify-center"
          style={{
            perspective: '1350px',
            perspectiveOrigin: '50% 50%',
          }}
        >
          {/* Soft top/bottom white feather masks inside the stage for seamless vertical fade */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 z-20 bg-gradient-to-b from-white to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-20 bg-gradient-to-t from-white to-transparent" />

          {/* Desktop 3D Rotating Helix */}
          <motion.div
            className="relative hidden md:block"
            style={{
              width: 0,
              height: 0,
              transformStyle: 'preserve-3d',
              rotateY,
              y: translateY,
              rotateX: -3,
            }}
          >
            {CATEGORIES.map((cat, idx) => {
              const itemAngle = idx * angleStep;
              const itemY = idx * verticalStep;
              const delta = idx - smoothVal;
              const absDelta = Math.abs(delta);
              const isFront = idx === activeIndex;

              // Hide rear cards completely so mirrored/back-facing cards never appear
              const cardOpacity =
                absDelta <= 1.25
                  ? 1
                  : absDelta <= 1.9
                  ? Math.max(0, 1 - (absDelta - 1.25) / 0.65)
                  : 0;

              return (
                <div
                  key={cat.slug}
                  style={{
                    position: 'absolute',
                    left: '-180px',
                    top: '-122px',
                    width: '360px',
                    height: '244px',
                    transformStyle: 'preserve-3d',
                    transform: `translateY(${itemY}px) rotateY(${itemAngle}deg) translateZ(${radiusDesktop}px)`,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    opacity: cardOpacity,
                    pointerEvents: absDelta < 1.3 ? 'auto' : 'none',
                    transition: 'opacity 180ms linear',
                  }}
                >
                  <Link
                    to={`/catalogue?category=${encodeURIComponent(cat.name)}`}
                    className={`group relative block h-full w-full overflow-hidden shadow-2xl transition-all duration-500 ${
                      isFront
                        ? 'ring-1 ring-[#c5a880]/75 brightness-100'
                        : 'brightness-[0.88] hover:brightness-100'
                    }`}
                  >
                    <img
                      src={cat.coverImage}
                      alt={cat.displayTitle}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/78 via-[#0c0c0c]/10 to-[#0c0c0c]/18" />

                    <span className="absolute top-4 left-5 font-serif text-[24px] leading-none text-white/95 drop-shadow">
                      {cat.num}
                    </span>

                    <span className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-8">
                      <h3 className="font-serif text-[36px] font-normal leading-[0.98] tracking-[-0.02em] text-white drop-shadow">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-[10px] tracking-[0.16em] uppercase text-[#f5f3f0]/85">
                        {cat.tagline}
                      </p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </motion.div>

          {/* Mobile 3D Tilt Stack */}
          <div className="md:hidden relative w-[84vw] max-w-[340px] h-[250px]">
            {CATEGORIES.map((cat, idx) => {
              const offset = idx - activeIndex;
              if (Math.abs(offset) > 1) return null;

              return (
                <motion.div
                  key={cat.slug}
                  animate={{
                    x: offset * 34,
                    y: offset * 18,
                    scale: offset === 0 ? 1 : 0.88,
                    rotateY: offset * -22,
                    opacity: offset === 0 ? 1 : 0.4,
                    zIndex: 20 - Math.abs(offset),
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Link
                    to={`/catalogue?category=${encodeURIComponent(cat.name)}`}
                    className="relative block h-full w-full overflow-hidden shadow-xl"
                  >
                    <img
                      src={cat.coverImage}
                      alt={cat.displayTitle}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/82 via-transparent to-[#0c0c0c]/15" />
                    <span className="absolute top-3.5 left-4 font-serif text-[22px] text-white">
                      {cat.num}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <h3 className="font-serif text-[32px] leading-none">{cat.name}</h3>
                      <p className="mt-1 text-[10px] tracking-[0.14em] uppercase text-white/80">
                        {cat.tagline}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM STATUS BAR — Solid white z-30 band so 3D cards NEVER collide with caption */}
        <div className="relative z-30 bg-white border-t border-[#d6d3d1]/50 py-5 px-5 sm:px-8">
          <div className="mx-auto w-full max-w-[1160px] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8a847c]">
                {activeCategory.num} / 0{count} · {activeCategory.displayTitle}
              </p>
              <p className="text-[13px] text-[#474744] max-w-lg line-clamp-1 mt-0.5">
                {activeCategory.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {CATEGORIES.map((c, idx) => (
                <span
                  key={c.slug}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-7 bg-[#181514]' : 'w-1.5 bg-[#d6d3d1]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
