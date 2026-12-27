import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_COLLECTIONS, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { FadeReveal, ImageReveal } from '../components/MotionPrimitives';

export const CollectionsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();

  // Dedicated Collection Detail View (Exact Aurelle /collections/:slug Pattern)
  if (slug) {
    const col = EDITORIAL_COLLECTIONS.find((c) => c.slug === slug) ?? EDITORIAL_COLLECTIONS[0];
    const items = PRODUCTS.filter((p) => col.filterCategories.includes(p.category));

    return (
      <div className="bg-[#fcfaf5] min-h-screen">
        <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <FadeReveal className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2.5 eyebrow">
                  <Link to="/" className="hover:text-[#1c1a16]">
                    HOME
                  </Link>
                  <span>/</span>
                  <Link to="/collections" className="hover:text-[#1c1a16]">
                    COLLECTIONS
                  </Link>
                  <span>/</span>
                  <span className="text-[#1c1a16]">{col.title.toUpperCase()}</span>
                </div>

                <p className="eyebrow text-[#8e7142]">{col.eyebrow}</p>
                <h1 className="font-serif text-[48px] sm:text-[62px] leading-[1.02] text-[#1c1a16]">
                  {col.title}
                </h1>
                <p className="text-[15px] leading-[1.75] text-[#6f675a] max-w-xl">
                  {col.description}
                </p>
              </FadeReveal>

              <ImageReveal className="lg:col-span-6">
                <div className="aspect-[4/5] max-h-[560px] w-full overflow-hidden border border-[#ddd4c4] bg-[#efe8dc]">
                  <img
                    src={col.coverImage}
                    alt={col.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="eyebrow mb-2">IN THIS COLLECTION</p>
              <h2 className="font-serif text-[36px] text-[#1c1a16]">
                {items.length} Handcrafted Pieces
              </h2>
            </div>
            <Link to="/collections" className="link-editorial text-[#1c1a16]">
              ALL COLLECTIONS
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {items.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Collections Index Page (Exact Aurelle /collections Pattern — 3 Dramatic Editorial Cards)
  return (
    <div className="bg-[#fcfaf5] min-h-screen">
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <FadeReveal className="max-w-3xl space-y-4">
            <p className="eyebrow">THE ARCHIVE</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] lg:text-[70px] leading-[1.02] tracking-[-0.02em] text-[#1c1a16]">
              Curated Collections
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-xl">
              Three signature chapters of Haroon Nadeem Jewellers — from heirloom 21K gold bridals
              to effortless everyday chains and natural diamond ateliers.
            </p>
          </FadeReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-20 lg:space-y-28">
        {EDITORIAL_COLLECTIONS.map((col, idx) => (
          <div
            key={col.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-20 border-b border-[#ddd4c4] last:border-b-0 last:pb-0"
          >
            <ImageReveal
              className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
            >
              <Link
                to={`/collections/${col.slug}`}
                className="group block aspect-[4/5] max-h-[600px] w-full overflow-hidden border border-[#ddd4c4] bg-[#f7f3eb]"
              >
                <img
                  src={col.coverImage}
                  alt={col.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </Link>
            </ImageReveal>

            <FadeReveal
              delay={0.1}
              className={`lg:col-span-6 space-y-6 ${
                idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'
              }`}
            >
              <p className="eyebrow text-[#8e7142]">{col.eyebrow}</p>
              <h2 className="font-serif text-[44px] sm:text-[54px] leading-[1.04] text-[#1c1a16]">
                {col.title}
              </h2>
              <p className="font-serif italic text-[22px] text-[#6f675a]">{col.subtitle}</p>
              <p className="text-[15px] leading-[1.75] text-[#6f675a] max-w-lg">
                {col.description}
              </p>
              <div className="pt-2">
                <Link to={`/collections/${col.slug}`} className="link-editorial text-[#1c1a16]">
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </FadeReveal>
          </div>
        ))}
      </section>
    </div>
  );
};
