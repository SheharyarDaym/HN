import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { CATALOGUE_PRODUCTS, CATEGORIES, HNJ_BRAND } from '../data/hnjData';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

export const CollectionPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'All';
  const [active, setActive] = useState<string>(urlCategory);

  useEffect(() => {
    setActive(urlCategory);
  }, [urlCategory]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.name.toLowerCase() === active.toLowerCase()),
    [active]
  );

  const items = useMemo(() => {
    if (!activeCategoryMeta) return CATALOGUE_PRODUCTS;
    return CATALOGUE_PRODUCTS.filter((p) => p.category === activeCategoryMeta.name);
  }, [activeCategoryMeta]);

  const handleSelect = (catName: string) => {
    if (catName === 'All' || catName === active) {
      setActive('All');
      setSearchParams({});
    } else {
      setActive(catName);
      setSearchParams({ category: catName });
    }
  };

  return (
    <div className="bg-white text-[#181514]">
      {/* Dark Inner Hero Banner with Exact Verbatim HNJ Catalogue / Category Copy */}
      <section className="relative overflow-hidden bg-[#0c0c0c] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <img
          src={activeCategoryMeta?.coverImage ?? '/images/editorial/heritage-banner.png'}
          alt="Haroon Nadeem Jewellers Catalogue"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/80 via-[#0c0c0c]/65 to-[#0c0c0c]" />

        <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12 text-center space-y-4">
          <p className="label-kicker text-[#c5a880]">
            {activeCategoryMeta ? activeCategoryMeta.tagline.toUpperCase() : 'CATALOGUE'}
          </p>
          <h1 className="heading-hero text-[42px] sm:text-[58px] lg:text-[66px] text-white">
            {activeCategoryMeta ? activeCategoryMeta.displayTitle : HNJ_BRAND.catalogueHeading}
          </h1>
          <p className="mx-auto max-w-2xl text-[15px] sm:text-[16px] leading-relaxed text-[#d6d3d1]/85">
            {activeCategoryMeta ? activeCategoryMeta.description : HNJ_BRAND.catalogueIntro}
          </p>
        </div>
      </section>

      {/* All 8 Real Category Pills (Exact Order from Image 1) */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-12 border-b border-[#d6d3d1]">
          <div className="flex flex-wrap items-center gap-2.5">
            {activeCategoryMeta && (
              <button
                type="button"
                onClick={() => handleSelect('All')}
                aria-label="Clear selected category"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a880] bg-[#181514] text-[#c5a880] hover:bg-[#c5a880] hover:text-[#0c0c0c] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => handleSelect('All')}
              className={`rounded-full px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                !activeCategoryMeta
                  ? 'bg-[#181514] text-white'
                  : 'bg-[#f5f3f0] border border-[#d6d3d1] text-[#474744] hover:border-[#181514]'
              }`}
            >
              All ({CATALOGUE_PRODUCTS.length})
            </button>

            {CATEGORIES.map((cat) => {
              const count = CATALOGUE_PRODUCTS.filter((p) => p.category === cat.name).length;
              const isSelected = activeCategoryMeta?.name === cat.name;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleSelect(cat.name)}
                  className={`rounded-full px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    isSelected
                      ? 'bg-[#181514] text-white'
                      : 'bg-[#f5f3f0] border border-[#d6d3d1] text-[#474744] hover:border-[#181514]'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <p className="text-[13px] text-[#777774] shrink-0">
            Showing {items.length} real {items.length === 1 ? 'creation' : 'creations'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-7">
          {items.map((item, idx) => (
            <ProductCard key={item.slug} item={item} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
};
