import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BlurTextReveal } from './Reveal';

export interface ProcessScene {
  step: string;
  title: string;
  description: string;
  image: string;
}

// 3 Rich, Cohesive Luxury Scenes (Removed Image 2 per user request)
const PROCESS_SCENES: ProcessScene[] = [
  {
    step: '01',
    title: 'Inspired by Heritage',
    description:
      'Every creation begins with pure 21K gold and Lahore’s timeless goldsmithing legacy, blending intricate filigree with modern elegance.',
    image: '/images/editorial/process-1-heritage.png',
  },
  {
    step: '02',
    title: 'Crafted with Care',
    description:
      'From concept to finished piece inside our Suha Bazar workshop, each hand-twisted bangle and sculpted medallion reflects meticulous artisan precision.',
    image: '/images/editorial/craft-atelier.png',
  },
  {
    step: '03',
    title: 'Made to Be Cherished',
    description:
      'Every bridal heirloom passes strict purity verification with zero making charges and our 84% Pure Gold Back Guarantee before reaching you.',
    image: '/images/editorial/bridal-portrait.png',
  },
];

const PROCESS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const StickyProcessShowcase: React.FC = () => {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const total = PROCESS_SCENES.length;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Smooth spring-damped progress bar + continuous subtle breathing parallax on every scroll pixel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    mass: 0.14,
  });

  const continuousDriftY = useTransform(smoothProgress, [0, 1], ['-2%', '2%']);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    // Clean, well-balanced 3-zone switching (0..0.33, 0.33..0.67, 0.67..1)
    const idx = Math.min(total - 1, Math.max(0, Math.floor(latest * total * 0.999)));
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const jumpToScene = (idx: number) => {
    setActiveIndex(idx);
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = runwayRef.current.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetProgress = idx === 0 ? 0.02 : idx === total - 1 ? 0.96 : (idx + 0.45) / total;
      window.scrollTo({
        top: sectionTop + scrollable * targetProgress,
        behavior: 'smooth',
      });
    }
  };

  const activeScene = PROCESS_SCENES[activeIndex] ?? PROCESS_SCENES[0];
  const titleWords = activeScene.title.split(' ');

  return (
    <section className="relative bg-white text-[#181514]">
      {/* Top Centered Blur-Reveal Headline */}
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8 pt-24 pb-14 lg:pt-28 lg:pb-16 text-center space-y-4">
        <p className="label-kicker text-[#c5a880]">HAROON NADEEM ATELIER</p>
        <BlurTextReveal
          text="Built with Purpose. Made to Last."
          className="heading-section text-[42px] sm:text-[56px] lg:text-[68px] text-[#181514]"
        />
      </div>

      {/* Balanced 240vh Scroll Runway (3 Crisp, Responsive Scroll Zones) */}
      <div
        ref={runwayRef}
        data-navbar-theme="transparent"
        className="relative w-full h-[240vh]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#120e0b]">
          {/* All 3 Full-Bleed Scenes Layered In-Place with Continuous Parallax + Velvety Rack-Focus */}
          <motion.div
            style={{ y: continuousDriftY }}
            className="pointer-events-none absolute -inset-y-6 inset-x-0 will-change-transform"
          >
            {PROCESS_SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <motion.div
                  key={scene.step}
                  initial={false}
                  animate={
                    isActive
                      ? {
                          opacity: 1,
                          scale: 1,
                          filter: 'blur(0px)',
                        }
                      : {
                          opacity: 0,
                          scale: isPast ? 0.96 : 1.16,
                          filter: 'blur(4px)',
                        }
                  }
                  transition={{
                    duration: 0.65,
                    ease: PROCESS_EASE,
                  }}
                  style={{
                    zIndex: isActive ? 10 : isPast ? 4 : 6,
                    willChange: 'transform, opacity, filter',
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  <img
                    src={scene.image}
                    alt={scene.title}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom Atmospheric Contrast Scrim */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,12,12,0.14) 0%, rgba(12,12,12,0.06) 46%, rgba(12,12,12,0.62) 82%, rgba(12,12,12,0.88) 100%)',
            }}
          />

          {/* Top-Right Interactive Progress Dots & Step Counter (01–03) */}
          <div className="absolute top-24 right-6 sm:right-12 z-30 flex items-center gap-3">
            <div className="flex items-center gap-2">
              {PROCESS_SCENES.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  aria-label={`Jump to ${s.title}`}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    idx === activeIndex
                      ? 'w-8 bg-[#c5a880]'
                      : 'w-2 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
            <div className="rounded-full border border-white/20 bg-black/35 px-4 py-1.5 backdrop-blur-md text-[11px] font-medium tracking-[0.22em] uppercase text-[#f5f3f0]">
              {activeScene.step} / 0{total}
            </div>
          </div>

          {/* Continuous Bottom Gold Scroll Progress Bar */}
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#c5a880]"
          />

          {/* Bottom-Centered Word-by-Word Blur-Reveal Copy */}
          <div className="absolute inset-x-0 bottom-12 sm:bottom-16 lg:bottom-20 z-30 mx-auto max-w-3xl px-6 text-center text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.step}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                transition={{ duration: 0.25, ease: PROCESS_EASE }}
              >
                <h3 className="font-serif text-[40px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.02em] text-white drop-shadow-md">
                  {titleWords.map((word, wIdx) => (
                    <motion.span
                      key={`${activeScene.step}-${word}-${wIdx}`}
                      initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        type: 'spring',
                        bounce: 0,
                        duration: 0.42,
                        delay: wIdx * 0.045,
                      }}
                      className="inline-block"
                    >
                      {word}
                      {wIdx < titleWords.length - 1 ? '\u00A0' : ''}
                    </motion.span>
                  ))}
                </h3>

                <motion.p
                  initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12,
                    ease: PROCESS_EASE,
                  }}
                  className="mt-4 mx-auto max-w-2xl text-[14px] sm:text-[16px] leading-[1.65] text-white/90 drop-shadow"
                >
                  {activeScene.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
