import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useInquiry } from '../context/InquiryContext';
import { AURELLE_EASE } from './MotionPrimitives';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch } = useInquiry();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stones.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-[#141414]/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: AURELLE_EASE }}
            className="fixed inset-x-0 top-0 z-50 bg-[#fcfaf5] border-b border-[#ddd4c4] shadow-xl max-h-[85vh] overflow-y-auto"
          >
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-8">
              <div className="flex items-center gap-4 border-b border-[#1c1a16] pb-3.5">
                <Search className="w-5 h-5 text-[#9a917f]" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search bangles, bridal sets, jhumkas, diamonds, chains..."
                  className="w-full bg-transparent font-serif text-[22px] sm:text-[26px] text-[#1c1a16] placeholder:text-[#9a917f] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-1.5 text-[#1c1a16] hover:text-[#8e7142]"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Quick Categories */}
              <div className="mt-5 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/categories/${c.slug}`}
                    onClick={closeSearch}
                    className="px-3.5 py-1.5 border border-[#ddd4c4] bg-[#f7f3eb] text-[10px] tracking-[0.22em] uppercase text-[#6f675a] hover:border-[#1c1a16] hover:text-[#1c1a16] transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>

              {/* Results */}
              <div className="mt-8">
                <p className="eyebrow mb-4">
                  {query.trim() ? `RESULTS (${results.length})` : 'FEATURED CREATIONS'}
                </p>

                {results.length === 0 ? (
                  <p className="py-8 font-serif text-[22px] text-[#6f675a]">
                    No pieces matched “{query}”. Try searching for bangles, rubies, chains, or diamonds.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    {results.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="aspect-[4/5] bg-[#f7f3eb] overflow-hidden border border-[#ddd4c4]/60">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2.5 font-serif text-[18px] leading-snug text-[#1c1a16] group-hover:text-[#8e7142] transition-colors">
                          {item.title}
                        </p>
                        <p className="text-[10px] tracking-[0.18em] uppercase text-[#9a917f] mt-0.5">
                          {item.category} · {item.karat}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
