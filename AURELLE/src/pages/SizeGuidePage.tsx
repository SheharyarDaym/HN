import React from 'react';
import { Link } from 'react-router-dom';
import { FadeReveal } from '../components/MotionPrimitives';

const RING_SIZES = [
  { us: '5', pk: '10', diameter: '15.7 mm', circumference: '49.3 mm' },
  { us: '5½', pk: '11', diameter: '16.1 mm', circumference: '50.6 mm' },
  { us: '6', pk: '12', diameter: '16.5 mm', circumference: '51.9 mm' },
  { us: '6½', pk: '13', diameter: '16.9 mm', circumference: '53.1 mm' },
  { us: '7', pk: '14', diameter: '17.3 mm', circumference: '54.4 mm' },
  { us: '7½', pk: '15', diameter: '17.7 mm', circumference: '55.7 mm' },
  { us: '8', pk: '16', diameter: '18.1 mm', circumference: '57.0 mm' },
  { us: '8½', pk: '17', diameter: '18.5 mm', circumference: '58.3 mm' },
  { us: '9', pk: '18', diameter: '19.0 mm', circumference: '59.5 mm' },
];

const BANGLE_SIZES = [
  { size: '2-2', diameter: '54.0 mm', inches: '2.12 in', fit: 'Petite' },
  { size: '2-4', diameter: '57.2 mm', inches: '2.25 in', fit: 'Small' },
  { size: '2-6', diameter: '60.3 mm', inches: '2.37 in', fit: 'Medium' },
  { size: '2-8', diameter: '63.5 mm', inches: '2.50 in', fit: 'Large' },
  { size: '2-10', diameter: '66.7 mm', inches: '2.62 in', fit: 'Extra Large' },
];

export const SizeGuidePage: React.FC = () => {
  return (
    <div className="bg-[#fcfaf5] min-h-screen text-[#1c1a16]">
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <FadeReveal className="max-w-3xl space-y-4">
            <p className="eyebrow">CLIENT CARE</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] leading-[1.02] text-[#1c1a16]">
              Finding your fit
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-2xl">
              Measured guidance for rings and bangles, so each 21K gold piece rests exactly as
              intended. Should you fall between sizes, our Lahore workshop custom-sizes every piece
              to your exact fit.
            </p>
          </FadeReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-20">
        {/* Ring Sizing Table (Exact Aurelle Size Guide Structure) */}
        <FadeReveal className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#1c1a16]">
            <div>
              <p className="eyebrow">RING SIZING</p>
              <h2 className="font-serif text-[34px] text-[#1c1a16] mt-1">Rings</h2>
            </div>
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#9a917f]">
              All measurements in millimetres
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ddd4c4] eyebrow">
                  <th className="py-4 font-normal">US SIZE</th>
                  <th className="py-4 font-normal">PK / ASIA</th>
                  <th className="py-4 font-normal">INSIDE DIAMETER</th>
                  <th className="py-4 font-normal">CIRCUMFERENCE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ddd4c4]">
                {RING_SIZES.map((row) => (
                  <tr key={row.us} className="hover:bg-[#f7f3eb]/60 transition-colors">
                    <td className="py-4 font-serif text-[22px] text-[#1c1a16]">{row.us}</td>
                    <td className="py-4 text-[14px] text-[#6f675a]">{row.pk}</td>
                    <td className="py-4 text-[14px] text-[#6f675a]">{row.diameter}</td>
                    <td className="py-4 text-[14px] text-[#6f675a]">{row.circumference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeReveal>

        {/* Bangle Sizing Table */}
        <FadeReveal className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#1c1a16]">
            <div>
              <p className="eyebrow">BANGLE &amp; KANGAN SIZING</p>
              <h2 className="font-serif text-[34px] text-[#1c1a16] mt-1">Bangles</h2>
            </div>
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#9a917f]">
              Standard Pakistani Bangle Gauge
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ddd4c4] eyebrow">
                  <th className="py-4 font-normal">BANGLE SIZE</th>
                  <th className="py-4 font-normal">INSIDE DIAMETER</th>
                  <th className="py-4 font-normal">INCHES</th>
                  <th className="py-4 font-normal">FIT PROFILE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ddd4c4]">
                {BANGLE_SIZES.map((row) => (
                  <tr key={row.size} className="hover:bg-[#f7f3eb]/60 transition-colors">
                    <td className="py-4 font-serif text-[22px] text-[#1c1a16]">{row.size}</td>
                    <td className="py-4 text-[14px] text-[#6f675a]">{row.diameter}</td>
                    <td className="py-4 text-[14px] text-[#6f675a]">{row.inches}</td>
                    <td className="py-4 text-[14px] text-[#6f675a]">{row.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeReveal>

        <div className="pt-8 border-t border-[#ddd4c4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-serif text-[26px] text-[#1c1a16]">Need personal sizing guidance?</p>
          <Link to="/contact" className="link-editorial text-[#1c1a16]">
            VISIT OR MESSAGE OUR SHOWROOM
          </Link>
        </div>
      </section>
    </div>
  );
};
