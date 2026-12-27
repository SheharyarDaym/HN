import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  GUIDING_PILLARS,
  OUTSTANDING_FEATURES,
  PROMISE_METRICS,
} from '../data/catalog';
import { FadeReveal, ImageReveal } from '../components/MotionPrimitives';

const COMMITMENTS = [
  {
    num: 'I.',
    text: '21K pure gold, guaranteed — backed by our 84% Pure Gold Back Guarantee.',
  },
  {
    num: 'II.',
    text: 'Zero making charges, zero polish charges, zero wastage, and zero labour charges.',
  },
  {
    num: 'III.',
    text: 'Direct manufacturing from raw gold to finished heirloom in Suha Bazar, Lahore.',
  },
  {
    num: 'IV.',
    text: '1:1 dedicated guidance for bridal families, private collectors, and wholesale partners.',
  },
];

export const OurCraftPage: React.FC = () => {
  return (
    <div className="bg-[#fcfaf5] text-[#1c1a16]">
      {/* 1. Opening Editorial Hero (Exact Aurelle /our-craft "THE ATELIER — Made by patient hands") */}
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <FadeReveal className="lg:col-span-7 space-y-6">
              <p className="eyebrow">OUR PROMISE &amp; ATELIER</p>
              <h1 className="font-serif text-[52px] sm:text-[68px] lg:text-[78px] leading-[0.98] tracking-[-0.025em] text-[#1c1a16]">
                Defined by purity,
                <br />
                <span className="italic">shaped by hand.</span>
              </h1>
            </FadeReveal>

            <FadeReveal delay={0.12} className="lg:col-span-5">
              <h4 className="font-serif text-[26px] sm:text-[30px] leading-[1.3] text-[#1c1a16]">
                We promise jewellery defined by purity, craftsmanship, and transparency — with
                every detail reflecting the standards we stand behind.
              </h4>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* 2. PROCESS Split Section */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <ImageReveal className="lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden border border-[#ddd4c4] bg-[#1c1a16]">
              <img
                src="/images/editorial/craft-atelier.png"
                alt="Lahore master goldsmith bench work"
                className="h-full w-full object-cover"
              />
            </div>
          </ImageReveal>

          <FadeReveal delay={0.1} className="lg:col-span-6 space-y-6 max-w-xl">
            <p className="eyebrow text-[#8e7142]">PROCESS</p>
            <h2 className="font-serif text-[46px] sm:text-[56px] leading-[1.0] text-[#1c1a16]">
              Slow work,
              <br />
              <span className="italic">sure hands.</span>
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#6f675a]">
              Every piece we create reflects our pursuit of beauty — from pure raw gold to the
              finest finish. Each bangle, choker, ring, and chain is cast, hand-engraved,
              granulated, set, and polished inside our own Lahore manufacturing workshop.
            </p>
            <div className="pt-4 grid grid-cols-2 gap-3 text-[13px] text-[#6f675a]">
              {GUIDING_PILLARS.slice(0, 4).map((p) => (
                <div key={p} className="flex items-start gap-2.5 py-2 border-t border-[#ddd4c4]">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#8e7142] shrink-0" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* 3. MATERIALS Split Section */}
      <section className="bg-[#efe8dc]/55 border-y border-[#ddd4c4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeReveal className="lg:col-span-6 lg:order-1 order-2 space-y-6 max-w-xl">
              <p className="eyebrow text-[#8e7142]">MATERIALS &amp; TRANSPARENCY</p>
              <h2 className="font-serif text-[46px] sm:text-[56px] leading-[1.0] text-[#1c1a16]">
                Pure gold,
                <br />
                <span className="italic">zero hidden charges.</span>
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#6f675a]">
                Our mission is to make every jewellery experience personal, transparent, and worth
                remembering. You pay strictly for the gold — with no making charges, no polish
                charges, no wastage charges, and no labour charges.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-3 text-[13px] text-[#6f675a]">
                {GUIDING_PILLARS.slice(4).map((p) => (
                  <div key={p} className="flex items-start gap-2.5 py-2 border-t border-[#ddd4c4]">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#8e7142] shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </FadeReveal>

            <ImageReveal className="lg:col-span-6 lg:order-2 order-1">
              <div className="aspect-[4/5] overflow-hidden border border-[#ddd4c4] bg-[#f7f3eb]">
                <img
                  src="/images/editorial/bridal-portrait.png"
                  alt="Heirloom 21K pure gold bridal jewellery"
                  className="h-full w-full object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 4. KEY METRICS & COMMITMENTS (Exact Aurelle I-IV List + HNJ Stats) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <FadeReveal className="lg:col-span-5 space-y-4">
            <p className="eyebrow">COMMITMENTS</p>
            <h2 className="font-serif text-[46px] sm:text-[56px] leading-[1.02] text-[#1c1a16]">
              Quietly
              <br />
              <span className="italic">held.</span>
            </h2>
            <p className="text-[14px] leading-[1.7] text-[#6f675a] max-w-sm">
              Defined by trust, not just numbers — these standards guide every piece that leaves
              our Suha Bazar showroom.
            </p>
          </FadeReveal>

          <div className="lg:col-span-7 divide-y divide-[#ddd4c4] border-y border-[#ddd4c4]">
            {COMMITMENTS.map((c) => (
              <FadeReveal key={c.num} className="py-7 flex items-baseline gap-8">
                <span className="eyebrow text-[#8e7142] w-8 shrink-0">{c.num}</span>
                <h4 className="font-serif text-[26px] sm:text-[30px] leading-[1.25] text-[#1c1a16]">
                  {c.text}
                </h4>
              </FadeReveal>
            ))}
          </div>
        </div>

        {/* Metrics Band */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#ddd4c4]">
          {PROMISE_METRICS.map((m) => (
            <div
              key={m.label}
              className="p-8 border-r border-b border-[#ddd4c4] bg-[#f7f3eb]/60 space-y-2"
            >
              <p className="font-serif text-[46px] leading-none text-[#1c1a16]">{m.value}</p>
              <p className="text-[13px] leading-relaxed text-[#6f675a]">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Five Pillars Summary + Final CTA */}
      <section className="bg-[#f7f3eb] border-t border-[#ddd4c4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 text-center space-y-6">
          <p className="eyebrow">HAROON NADEEM JEWELLERS · LAHORE</p>
          <h3 className="font-serif text-[42px] sm:text-[54px] leading-[1.06] text-[#1c1a16]">
            Made to be <span className="italic">kept.</span>
          </h3>
          <div className="pt-2 flex flex-wrap justify-center gap-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-[#1c1a16] px-8 py-4 text-[11px] tracking-[0.24em] uppercase text-[#fcfaf5] hover:bg-[#8e7142] transition-colors"
            >
              <span>SHOP THE CATALOGUE</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <Link to="/contact" className="link-editorial text-[#1c1a16] self-center">
              VISIT THE SHOWROOM
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Keep OUTSTANDING_FEATURES referenced cleanly if needed later
void OUTSTANDING_FEATURES;
