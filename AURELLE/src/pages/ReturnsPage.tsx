import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/catalog';
import { FadeReveal } from '../components/MotionPrimitives';

export const ReturnsPage: React.FC = () => {
  return (
    <div className="bg-[#fcfaf5] min-h-screen text-[#1c1a16]">
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <FadeReveal className="max-w-3xl space-y-4">
            <p className="eyebrow">HAROON NADEEM CLIENT CARE</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] leading-[1.02] text-[#1c1a16]">
              Purity Guarantee &amp; Value Policy
            </h1>
            <h4 className="font-serif italic text-[26px] text-[#6f675a]">
              We want every Haroon Nadeem Jewellers piece to feel transparent, lasting, and
              entirely yours.
            </h4>
          </FadeReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24 divide-y divide-[#ddd4c4]">
        <FadeReveal className="py-9 first:pt-0 space-y-3">
          <p className="eyebrow text-[#8e7142]">01 · ZERO MAKING CHARGES</p>
          <h3 className="font-serif text-[34px] text-[#1c1a16]">Exceptional Value Offer</h3>
          <p className="text-[15px] leading-[1.8] text-[#6f675a]">
            Enjoy transparent gold pricing at Haroon Nadeem Jewellers with no making charges, no
            polish charges, no wastage charges, and no labour charges. Simply pay the price of the
            gold based on verified weight and the prevailing market rate.
          </p>
        </FadeReveal>

        <FadeReveal className="py-9 space-y-3">
          <p className="eyebrow text-[#8e7142]">02 · BUYBACK &amp; EXCHANGE</p>
          <h3 className="font-serif text-[34px] text-[#1c1a16]">84% Pure Gold Back Guarantee</h3>
          <p className="text-[15px] leading-[1.8] text-[#6f675a]">
            Haroon Nadeem Jewellers stands behind the authenticity and purity of its gold with an
            84% Pure Gold Back Guarantee, giving our clients clear, written confidence whenever
            upgrading, exchanging, or returning gold jewellery at our showroom.
          </p>
        </FadeReveal>

        <FadeReveal className="py-9 space-y-3">
          <p className="eyebrow text-[#8e7142]">03 · RESIZING &amp; CARE</p>
          <h3 className="font-serif text-[34px] text-[#1c1a16]">Atelier Adjustments &amp; Inspection</h3>
          <p className="text-[15px] leading-[1.8] text-[#6f675a]">
            As an in-house manufacturer in Suha Bazar, Lahore, our artisans provide careful
            resizing, stone setting inspections, clasp checks, and professional ultrasonic cleaning
            to preserve your heirloom pieces across generations.
          </p>
        </FadeReveal>

        <FadeReveal className="py-9 space-y-3">
          <p className="eyebrow text-[#8e7142]">04 · SPEAK WITH US</p>
          <h3 className="font-serif text-[34px] text-[#1c1a16]">Showroom Client Services</h3>
          <p className="text-[15px] leading-[1.8] text-[#6f675a]">
            Visit us at {BRAND.address}, call {BRAND.phone}, message WhatsApp at {BRAND.whatsapp},
            or email{' '}
            <a href={`mailto:${BRAND.email}`} className="underline text-[#1c1a16]">
              {BRAND.email}
            </a>
            .
          </p>
          <div className="pt-3">
            <Link to="/contact" className="link-editorial text-[#1c1a16]">
              CONTACT THE SHOWROOM
            </Link>
          </div>
        </FadeReveal>
      </section>
    </div>
  );
};
