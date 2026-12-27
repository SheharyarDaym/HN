import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  CATALOGUE_PRODUCTS,
  getProductBySlug,
  HNJ_BRAND,
  PRODUCT_FAQS,
} from '../data/hnjData';
import { ProductCard } from '../components/ProductCard';
import { LUXURY_EASE, Reveal } from '../components/Reveal';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen || !product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight')
        setActiveIndex((prev) => (prev + 1) % product.gallery.length);
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, product]);

  if (!product) {
    return (
      <div className="pt-40 pb-28 px-5 text-center space-y-5">
        <h1 className="heading-section text-[46px]">Creation not found.</h1>
        <Link to="/catalogue" className="pill-dark">
          RETURN TO CATALOGUE
        </Link>
      </div>
    );
  }

  const activePhoto = product.gallery[activeIndex] ?? product.gallery[0];
  const nextImage = () => setActiveIndex((prev) => (prev + 1) % product.gallery.length);
  const prevImage = () =>
    setActiveIndex((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);

  // Same category first, then complementary pieces
  const related = [
    ...CATALOGUE_PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...CATALOGUE_PRODUCTS.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  const waUrl = buildWhatsAppLink(
    `Assalam-o-Alaikum Haroon Nadeem Jewellers,\nI would like to inquire about pricing, weight, and availability for:\n\n• ${product.title} (${product.sku})\n• Category: ${product.category}\n• ${product.weightLabel}`
  );

  return (
    <div className="bg-white text-[#181514]">
      {/* Dark Inner Hero */}
      <section className="relative overflow-hidden bg-[#0c0c0c] text-white pt-36 pb-16 lg:pt-44 lg:pb-20">
        <img
          src="/images/editorial/heritage-banner.png"
          alt="Haroon Nadeem Jewellers atelier"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/78 via-[#0c0c0c]/65 to-[#0c0c0c]" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 text-center space-y-3">
          <p className="label-kicker text-[#c5a880]">{product.category}</p>
          <h1 className="heading-hero text-[40px] sm:text-[54px] text-white">{product.title}</h1>
          <p className="mx-auto max-w-xl text-[15px] text-[#d6d3d1]/82">
            Explore every angle — studio presentation, zoomed macro craftsmanship, wide editorial
            staging, and on-model perspective.
          </p>
        </div>
      </section>

      {/* Main Split PDP with Full 4-Image Multi-Angle Gallery UI */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        <div className="flex items-center justify-between gap-4 mb-10">
          <Link
            to={`/catalogue?category=${encodeURIComponent(product.category)}`}
            className="inline-flex items-center gap-2 text-[13px] text-[#777774] hover:text-[#181514] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {product.category}</span>
          </Link>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#8a847c]">
            {product.sku} · {activeIndex + 1} / {product.gallery.length}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Multi-Angle Interactive 4-Image Gallery */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            {/* Primary Viewport */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#f5f3f0] border border-[#d6d3d1]/80 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={`${product.title} — ${activePhoto.label}`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  onClick={() => setLightboxOpen(true)}
                  className="h-full w-full object-cover cursor-zoom-in"
                />
              </AnimatePresence>

              {/* Angle Label Pill */}
              <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#181514]/82 backdrop-blur-md px-4 py-1.5 text-[10px] font-medium tracking-[0.18em] uppercase text-white">
                0{activeIndex + 1} · {activePhoto.label}
              </div>

              {/* Zoom Trigger */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand image to fullscreen"
                className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#181514] hover:bg-[#181514] hover:text-white transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom</span>
              </button>

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous angle"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#181514] shadow-md backdrop-blur-sm hover:bg-[#181514] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next angle"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#181514] shadow-md backdrop-blur-sm hover:bg-[#181514] hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Caption Bar */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0c0c]/75 to-transparent px-5 py-4 text-white">
                <p className="text-[12px] text-white/90">{activePhoto.caption}</p>
              </div>
            </div>

            {/* 4 Interactive Angle Thumbnails (Studio Hero / Macro Detail / Editorial Wide / On Model) */}
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group text-left rounded-xl overflow-hidden border transition-all ${
                      selected
                        ? 'border-[#181514] ring-1 ring-[#181514]'
                        : 'border-[#d6d3d1] opacity-75 hover:opacity-100 hover:border-[#8a847c]'
                    }`}
                  >
                    <div className="aspect-square overflow-hidden bg-[#f5f3f0]">
                      <img
                        src={img.src}
                        alt={`${product.title} ${img.label}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div
                      className={`px-2 py-1.5 text-center text-[10px] font-medium tracking-[0.1em] uppercase truncate ${
                        selected ? 'bg-[#181514] text-white' : 'bg-[#f5f3f0] text-[#474744]'
                      }`}
                    >
                      {img.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Details, Verbatim Showroom Inquiry Copy & WhatsApp CTA */}
          <Reveal delay={0.08} className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-[#f5f3f0] border border-[#d6d3d1] px-3.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#474744]">
                {product.category} · {product.badge}
              </span>
              <h2 className="heading-section text-[38px] sm:text-[48px] text-[#181514]">
                {product.title}
              </h2>
              <div className="pt-1">
                <p className="font-serif text-[28px] text-[#181514]">{product.weightLabel}</p>
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#c5a880] mt-1">
                  NO MAKING · NO POLISH · NO WASTAGE · NO LABOUR CHARGES
                </p>
              </div>
            </div>

            <p className="text-[15px] leading-[1.75] text-[#474744]">{product.description}</p>

            {/* Verbatim Showroom & Pricing Copy from haroonnadeemjewellers.com/item/:id */}
            <div className="rounded-2xl bg-[#181514] text-white p-6 space-y-3">
              <p className="label-kicker text-[#c5a880]">PRICING &amp; SHOWROOM DETAILS</p>
              <p className="text-[14px] leading-relaxed text-[#f5f3f0]/90">
                {HNJ_BRAND.itemInquiryCopy}
              </p>
              <div className="pt-2 border-t border-white/10 text-[13px] text-[#d6d3d1] space-y-1">
                <p>Showroom: {HNJ_BRAND.location}</p>
                <p>
                  Call: {HNJ_BRAND.phone} · WhatsApp: {HNJ_BRAND.whatsapp}
                </p>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5">
              <a href={waUrl} target="_blank" rel="noreferrer" className="pill-dark flex-1 !py-4">
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                <span>Inquire on WhatsApp</span>
              </a>
              <a
                href={HNJ_BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#181514] px-7 py-4 text-[12px] font-medium tracking-[0.12em] uppercase text-[#181514] hover:bg-[#f5f3f0] transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={1.7} />
                <span>{HNJ_BRAND.phone}</span>
              </a>
            </div>

            {/* Specifications */}
            <div className="pt-6 border-t border-[#d6d3d1] space-y-2.5">
              <p className="label-kicker text-[#8a847c] mb-3">CRAFT &amp; DETAILS</p>
              <p className="text-[14px] leading-relaxed text-[#474744] pb-2">
                {product.artisanNotes}
              </p>
              {product.specs.map((spec) => (
                <div key={spec} className="flex items-start gap-2.5 text-[14px] text-[#474744]">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#c5a880] shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>

            {/* 3 Assurance Rows */}
            <div className="rounded-2xl bg-[#f5f3f0] border border-[#d6d3d1]/80 p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <Sparkles className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <p className="text-[13px] leading-relaxed text-[#474744]">
                  <strong className="text-[#181514] font-medium">Exceptional Value Offer:</strong>{' '}
                  No making charges, no polish charges, no wastage charges, and no labour charges.
                  Simply pay the price of the gold.
                </p>
              </div>
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <p className="text-[13px] leading-relaxed text-[#474744]">
                  <strong className="text-[#181514] font-medium">
                    84% Pure Gold Back Guarantee:
                  </strong>{' '}
                  Added confidence in the authenticity and enduring value of your jewellery.
                </p>
              </div>
              <div className="flex items-start gap-3.5">
                <Package className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <p className="text-[13px] leading-relaxed text-[#474744]">
                  <strong className="text-[#181514] font-medium">1:1 Dedicated Guidance:</strong>{' '}
                  Personal assistance for sizing, bridal pairing, and wholesale or retail orders.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Frequently Asked Inquiries */}
      <section className="bg-[#f5f3f0] border-y border-[#d6d3d1]/70 py-20 lg:py-28">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <Reveal className="text-center mb-12 space-y-3">
            <p className="label-kicker text-[#8a847c]">CLIENT SERVICES</p>
            <h2 className="heading-section text-[38px] sm:text-[48px] text-[#181514]">
              Frequently Asked Inquiries
            </h2>
          </Reveal>

          <div className="divide-y divide-[#d6d3d1] border-y border-[#d6d3d1]">
            {PRODUCT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-serif text-[24px] leading-snug text-[#181514] group-hover:text-[#8a847c] transition-colors">
                      {faq.q}
                    </span>
                    <span className="shrink-0 text-[#8a847c]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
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
                        <p className="pt-4 pr-6 text-[15px] leading-[1.7] text-[#474744]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Creations */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="label-kicker text-[#8a847c] mb-2">MORE FROM THE CATALOGUE</p>
            <h3 className="heading-section text-[36px] sm:text-[42px] text-[#181514]">
              You May Also Appreciate
            </h3>
          </div>
          <Link to="/catalogue" className="text-[12px] uppercase tracking-[0.18em] underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {related.map((item, idx) => (
            <ProductCard key={item.slug} item={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Fullscreen Lightbox with Angle Navigation */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#0c0c0c]/94 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen gallery"
              className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0c0c0c] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-white hover:text-[#0c0c0c] transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={activePhoto.src}
              alt={`${product.title} — ${activePhoto.label}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-[88vw] rounded-2xl object-contain"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-white hover:text-[#0c0c0c] transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-[#c5a880]">
              0{activeIndex + 1} / 0{product.gallery.length} · {activePhoto.label} —{' '}
              {activePhoto.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
