import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import {
  CATEGORIES,
  getCategoryBySlug,
  PRODUCTS,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { FadeReveal } from '../components/MotionPrimitives';

export const ShopPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeCategoryInfo = slug ? getCategoryBySlug(slug) : undefined;
  const [selectedSurface, setSelectedSurface] = useState<'all' | '21K' | 'diamonds'>('all');
  const [sortBy, setSortBy] = useState<'curated' | 'name-asc' | 'category'>('curated');

  const filteredProducts = useMemo(() => {
    let list = activeCategoryInfo
      ? PRODUCTS.filter((p) => p.categorySlug === activeCategoryInfo.slug)
      : [...PRODUCTS];

    if (selectedSurface === '21K') {
      list = list.filter((p) => p.karat.includes('21K'));
    } else if (selectedSurface === 'diamonds') {
      list = list.filter(
        (p) => p.category === 'Diamonds' || p.stones.toLowerCase().includes('diamond')
      );
    }

    if (sortBy === 'name-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'category') {
      list.sort((a, b) => a.category.localeCompare(b.category));
    }

    return list;
  }, [activeCategoryInfo, selectedSurface, sortBy]);

  return (
    <div className="bg-[#fcfaf5] min-h-screen">
      {/* Aurelle Editorial Catalogue Header */}
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <FadeReveal className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5 eyebrow">
              <Link to="/" className="hover:text-[#1c1a16] transition-colors">
                HOME
              </Link>
              <span>/</span>
              <Link to="/shop" className="hover:text-[#1c1a16] transition-colors">
                CATALOGUE
              </Link>
              {activeCategoryInfo && (
                <>
                  <span>/</span>
                  <span className="text-[#1c1a16]">{activeCategoryInfo.name.toUpperCase()}</span>
                </>
              )}
            </div>

            <h1 className="font-serif text-[46px] sm:text-[58px] lg:text-[66px] leading-[1.02] tracking-[-0.02em] text-[#1c1a16]">
              {activeCategoryInfo ? activeCategoryInfo.displayTitle : 'All Jewellery'}
            </h1>

            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-2xl">
              {activeCategoryInfo
                ? activeCategoryInfo.description
                : 'A curated archive of pure 21K gold and diamond creations from Haroon Nadeem Jewellers — crafted in Suha Bazar, Lahore with zero making, polish, wastage, or labour charges.'}
            </p>
          </FadeReveal>

          {/* Aurelle Category Navigation Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <Link
              to="/shop"
              className={`px-4 py-2 text-[11px] tracking-[0.22em] uppercase border transition-colors ${
                !activeCategoryInfo
                  ? 'bg-[#1c1a16] text-[#fcfaf5] border-[#1c1a16]'
                  : 'bg-[#fcfaf5] text-[#6f675a] border-[#ddd4c4] hover:border-[#1c1a16] hover:text-[#1c1a16]'
              }`}
            >
              All ({PRODUCTS.length})
            </Link>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              const active = activeCategoryInfo?.slug === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  to={`/categories/${cat.slug}`}
                  className={`px-4 py-2 text-[11px] tracking-[0.22em] uppercase border transition-colors ${
                    active
                      ? 'bg-[#1c1a16] text-[#fcfaf5] border-[#1c1a16]'
                      : 'bg-[#fcfaf5] text-[#6f675a] border-[#ddd4c4] hover:border-[#1c1a16] hover:text-[#1c1a16]'
                  }`}
                >
                  {cat.name} ({count})
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter & Sort Toolbar + 4-Column Architectural Product Grid */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#ddd4c4]">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#6f675a]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#9a917f]" strokeWidth={1.5} />
            <span>Showing {filteredProducts.length} pieces</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Purity' },
                  { id: '21K', label: '21K Pure Gold' },
                  { id: 'diamonds', label: 'Diamonds' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedSurface(opt.id)}
                  className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border transition-colors ${
                    selectedSurface === opt.id
                      ? 'border-[#8e7142] bg-[#f7f3eb] text-[#1c1a16]'
                      : 'border-[#ddd4c4] text-[#9a917f] hover:text-[#1c1a16]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort jewellery pieces"
              className="bg-transparent border border-[#ddd4c4] px-3.5 py-1.5 text-[11px] tracking-[0.18em] uppercase text-[#1c1a16] focus:outline-none focus:border-[#8e7142]"
            >
              <option value="curated">Sort: Curated</option>
              <option value="name-asc">Sort: A – Z</option>
              <option value="category">Sort: Category</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="font-serif text-[28px] text-[#1c1a16]">No pieces match this filter.</p>
            <button
              type="button"
              onClick={() => setSelectedSurface('all')}
              className="link-editorial text-[#1c1a16]"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
