import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BlurTextReveal } from './Reveal';

interface CoverflowSlide {
  id: string;
  model: string;
  piece: string;
  image: string;
  href: string;
}

const COVERFLOW_SLIDES: CoverflowSlide[] = [
  {
    id: 'cf-1',
    model: 'Hiba Bukhari',
    piece: 'Heirloom Bridal Gold Suite',
    image: '/images/shoots/shoot2/1.webp',
    href: '/shoots/hiba-bukhari',
  },
  {
    id: 'cf-2',
    model: 'Amna Ilyas',
    piece: 'Sculpted Bridal Choker & Bangles',
    image: '/images/shoots/shoot1/4.webp',
    href: '/shoots/amna-ilyas',
  },
  {
    id: 'cf-3',
    model: 'Crimson Medallion',
    piece: '21K Gold & Ruby Bridal Set',
    image: '/images/editorial/coverflow-2.png',
    href: '/catalogue/crimson-medallion-bridal-set',
  },
  {
    id: 'cf-4',
    model: 'Haroon Nadeem Heritage',
    piece: 'Navratan Ring, Bangles & 21K Chain',
    image: '/images/editorial/coverflow-1.png',
    href: '/catalogue/exquisite-navratan-dome-ring',
  },
  {
    id: 'cf-5',
    model: 'Diamond Atelier',
    piece: 'Timeless Diamond Cascade Suite',
    image: '/images/editorial/coverflow-3.png',
    href: '/catalogue/timeless-diamond-cascade',
  },
  {
    id: 'cf-6',
    model: 'Haroon Nadeem Bridal',
    piece: '21K Pearl & Filigree Choker',
    image: '/images/editorial/bridal-portrait.png',
    href: '/catalogue?category=Necklaces',
  },
  {
    id: 'cf-7',
    model: 'Memoona Qudoos',
    piece: 'Heritage Gold Haar & Jhumkas',
    image: '/images/shoots/shoot3/1.webp',
    href: '/shoots/memoona-qudoos',
  },
  {
    id: 'cf-8',
    model: 'Golden Heritage',
    piece: '22g 21K Pure Gold Bangles',
    image: '/images/editorial/craft-atelier.png',
    href: '/catalogue/golden-heritage-bangles',
  },
  {
    id: 'cf-9',
    model: 'Mansha Pasha',
    piece: 'Contemporary Bridal Gold',
    image: '/images/shoots/shoot4/cover-clean.jpg',
    href: '/shoots/mansha-pasha',
  },
];

function getCircularOffset(index: number, position: number, count: number): number {
  let diff = (((index - position) % count) + count) % count;
  if (diff > count / 2) diff -= count;
  return diff;
}

/**
 * Silky 60–120fps Hardware-Accelerated Infinite 3D Coverflow (Image 4 Fix):
 * - Direct GPU DOM transform updates inside requestAnimationFrame (ZERO React re-renders per frame!)
 * - Infinitely smooth C∞ continuous tanh/Gaussian curves (eliminates the piecewise snap at offset ±1)
 * - Lively, faster continuous glide (~0.72 slides/sec) that loops seamlessly forever
 */
export const ModelCoverflowSection: React.FC = () => {
  const count = COVERFLOW_SLIDES.length;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef<number>(4);
  const nudgeRef = useRef<number>(0);
  const pausedRef = useRef<boolean>(false);
  const lastCenterRef = useRef<number>(4);
  const [centerIdx, setCenterIdx] = useState<number>(4);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = (pos: number) => {
      const isSmall = window.innerWidth < 640;
      const spreadX = isSmall ? 300 : 520;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const offset = getCircularOffset(i, pos, count);
        const abs = Math.abs(offset);

        // Smooth C∞ curves: zero sudden kink when cards cross center or ±1
        const tx = Math.tanh(offset * 0.54) * spreadX + offset * (isSmall ? 26 : 44);
        const ry = -Math.tanh(offset * 0.92) * 44;
        const sc = 0.44 + 0.56 * Math.exp(-0.36 * abs * abs);
        const tz = 70 * Math.exp(-0.55 * abs * abs) - abs * 65;
        const op = abs > 4.15 ? 0 : Math.exp(-0.21 * abs * abs);
        const zi = Math.round(40 - abs * 8);

        el.style.transform = `translate3d(${tx.toFixed(2)}px, 0px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        el.style.opacity = op.toFixed(3);
        el.style.zIndex = String(zi);
        el.style.pointerEvents = abs < 3.4 ? 'auto' : 'none';
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (Math.abs(nudgeRef.current) > 0.001) {
        const delta = nudgeRef.current * Math.min(1, dt * 9.5);
        posRef.current = (posRef.current + delta + count * 10) % count;
        nudgeRef.current -= delta;
      } else if (!pausedRef.current) {
        // Faster, butter-smooth continuous infinite loop (~0.72 slides/sec)
        posRef.current = (posRef.current + dt * 0.72) % count;
      }

      applyTransforms(posRef.current);

      const nearest = ((Math.round(posRef.current) % count) + count) % count;
      if (nearest !== lastCenterRef.current) {
        lastCenterRef.current = nearest;
        setCenterIdx(nearest);
      }

      rafId = requestAnimationFrame(tick);
    };

    applyTransforms(posRef.current);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count]);

  const nudge = (deltaSlides: number) => {
    nudgeRef.current += deltaSlides;
  };

  const handleCardClick = (idx: number, e: React.MouseEvent) => {
    const offset = getCircularOffset(idx, posRef.current, count);
    if (Math.abs(offset) > 0.4) {
      e.preventDefault();
      nudge(offset);
    }
  };

  const current = COVERFLOW_SLIDES[centerIdx];

  return (
    <section className="relative overflow-hidden bg-white text-[#181514] py-20 lg:py-28">
      {/* Centered Editorial Title */}
      <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center mb-12 lg:mb-14">
        <BlurTextReveal
          text="Loved By Those Who Appreciate Timeless Beauty"
          className="heading-section text-[38px] sm:text-[50px] lg:text-[58px] text-[#181514]"
        />
      </div>

      {/* Hardware-Accelerated Infinite 3D Perspective Coverflow Stage */}
      <div
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        className="relative mx-auto w-full max-w-[1440px] h-[340px] sm:h-[410px] lg:h-[450px] flex items-center justify-center overflow-hidden select-none"
        style={{ perspective: '1400px' }}
      >
        {/* Exact aurelle.framer.ai Frosted Blur + White Edge Vignette Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-44 z-50 bg-gradient-to-r from-white via-white/70 to-transparent"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-44 z-50 bg-gradient-to-l from-white via-white/70 to-transparent"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            maskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
          }}
        />

        {COVERFLOW_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{
              transformStyle: 'preserve-3d',
              willChange: 'transform, opacity',
            }}
            className="absolute w-[250px] h-[250px] sm:w-[340px] sm:h-[340px] lg:w-[390px] lg:h-[390px] overflow-hidden bg-[#f5f3f0] shadow-xl"
          >
            <Link
              to={slide.href}
              onClick={(e) => handleCardClick(idx, e)}
              className="group block h-full w-full relative"
            >
              <img
                src={slide.image}
                alt={`${slide.model} — ${slide.piece}`}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0c0c]/75 via-[#0c0c0c]/20 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880]">
                  {slide.model}
                </p>
                <p className="font-serif text-[22px] leading-tight">{slide.piece}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Synced Caption & Manual Nudge Controls */}
      <div className="mx-auto max-w-xl px-5 mt-7 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous look"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6d3d1] text-[#181514] hover:border-[#181514] hover:bg-[#181514] hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-center min-h-[52px] flex flex-col justify-center">
          <p className="font-serif text-[24px] leading-tight text-[#181514]">{current.model}</p>
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#8a847c] mt-0.5">
            {current.piece}
          </p>
        </div>

        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Next look"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6d3d1] text-[#181514] hover:border-[#181514] hover:bg-[#181514] hover:text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
