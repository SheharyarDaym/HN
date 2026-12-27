import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_GROUPS } from '../data/catalog';
import { FadeReveal } from '../components/MotionPrimitives';

export const FaqPage: React.FC = () => {
  const [openKey, setOpenKey] = useState<string | null>('PRICING & PURITY-0');

  return (
    <div className="bg-[#fcfaf5] min-h-screen text-[#1c1a16]">
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <FadeReveal className="max-w-3xl space-y-4">
            <p className="eyebrow">CLIENT SERVICES</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] leading-[1.02] text-[#1c1a16]">
              Questions, answered
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-2xl">
              Considered answers to the questions we hear most often regarding our 21K gold purity,
              zero making charges, and bespoke bridal service. For anything else, our Lahore
              showroom is always within reach.
            </p>
          </FadeReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-16">
        {FAQ_GROUPS.map((group) => (
          <div key={group.category} className="space-y-4">
            <p className="eyebrow text-[#8e7142]">{group.category}</p>
            <div className="border-t border-[#ddd4c4] divide-y divide-[#ddd4c4]">
              {group.items.map((item, idx) => {
                const key = `${group.category}-${idx}`;
                const isOpen = openKey === key;
                return (
                  <div key={key} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      className="w-full flex items-center justify-between gap-6 text-left group"
                    >
                      <h4 className="font-serif text-[24px] sm:text-[27px] leading-[1.25] text-[#1c1a16] group-hover:text-[#8e7142] transition-colors">
                        {item.q}
                      </h4>
                      <span className="text-[#9a917f] shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" strokeWidth={1.5} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-8 text-[15px] leading-[1.75] text-[#6f675a]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Bottom CTA matching Aurelle's "Still curious? CONTACT THE ATELIER" */}
        <div className="pt-10 border-t border-[#ddd4c4] text-center space-y-5">
          <h3 className="font-serif text-[36px] text-[#1c1a16]">Still curious?</h3>
          <Link to="/contact" className="link-editorial text-[#1c1a16]">
            CONTACT THE SHOWROOM
          </Link>
        </div>
      </section>
    </div>
  );
};
