import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Phone, ShieldCheck, Sparkles, ZoomIn, X } from 'lucide-react';
import { BRAND, getProductById, getWhatsAppUrl, PRODUCTS } from '../data/catalog';
import { useInquiry } from '../context/InquiryContext';
import { ProductCard } from '../components/ProductCard';
import { FadeReveal } from '../components/MotionPrimitives';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const { addItem } = useInquiry();
  const [zoomOpen, setZoomOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-28 text-center space-y-6">
        <p className="eyebrow">HAROON NADEEM ARCHIVE</p>
        <h1 className="font-serif text-[44px] text-[#1c1a16]">Piece not found.</h1>
        <p className="text-[15px] text-[#6f675a]">
          The piece you are looking for may have moved or belongs to a private bridal viewing.
        </p>
        <Link to="/shop" className="link-editorial text-[#1c1a16]">
          RETURN TO CATALOGUE
        </Link>
      </div>
    );
  }

  // Related pieces: same category first, then curated complementary pieces ("WEAR IT WITH")
  const related = [
    ...PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id),
    ...PRODUCTS.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  const handleAddToSelection = () => {
    addItem(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const whatsappDirectUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum Haroon Nadeem Jewellers, I would like to inquire about live gold weight and pricing for:\n\n• ${product.title}\n• Ref: ${product.sku}\n• Category: ${product.category}\n• Purity: ${product.karat}${product.weight ? `\n• Listed Weight: ${product.weight}` : ''}`
  );

  return (
    <div className="bg-[#fcfaf5] text-[#1c1a16]">
      {/* Breadcrumb Bar (Exact Aurelle PDP Pattern: HOME / SHOP / CATEGORY) */}
      <div className="border-b border-[#ddd4c4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 eyebrow">
            <Link to="/" className="hover:text-[#1c1a16] transition-colors">
              HOME
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#1c1a16] transition-colors">
              SHOP
            </Link>
            <span>/</span>
            <Link
              to={`/categories/${product.categorySlug}`}
              className="hover:text-[#1c1a16] transition-colors"
            >
              {product.category.toUpperCase()}
            </Link>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#6f675a] hover:text-[#1c1a16] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Back</span>
          </Link>
        </div>
      </div>

      {/* Main Split PDP Layout (Exact Aurelle 2-Column Sticky Gallery + Details) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              onClick={() => setZoomOpen(true)}
              className="group relative aspect-[4/5] w-full overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4] cursor-zoom-in"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#fcfaf5]/90 backdrop-blur-sm border border-[#ddd4c4] px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase text-[#1c1a16]">
                <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Inspect</span>
              </span>
            </div>
          </div>

          {/* Right: Editorial Details & Actions */}
          <FadeReveal className="lg:col-span-6 max-w-xl space-y-7">
            <div>
              <p className="eyebrow mb-3">
                {product.category.toUpperCase()} · {product.sku}
              </p>
              <h1 className="font-serif text-[40px] sm:text-[50px] leading-[1.06] text-[#1c1a16]">
                {product.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] tracking-[0.16em] uppercase text-[#8e7142]">
                <span>{product.karat}</span>
                {product.weight && (
                  <>
                    <span className="text-[#ddd4c4]">·</span>
                    <span>{product.weight}</span>
                  </>
                )}
                <span className="text-[#ddd4c4]">·</span>
                <span>Zero Making Charges</span>
              </div>
            </div>

            <p className="text-[15px] leading-[1.75] tracking-[0.02em] text-[#6f675a]">
              {product.description}
            </p>

            {/* Aurelle "Materials and details" Section */}
            <div className="pt-6 border-t border-[#ddd4c4] space-y-3">
              <p className="eyebrow-dark">MATERIALS AND DETAILS</p>
              <ul className="space-y-2.5 text-[14px] text-[#6f675a]">
                {product.materials.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8e7142] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8e7142] shrink-0" />
                  <span>Backed by our 84% Pure Gold Back Guarantee</span>
                </li>
              </ul>
            </div>

            {/* Primary & Secondary CTAs (Aurelle Full-Width Button Style) */}
            <div className="pt-4 space-y-3">
              <button
                type="button"
                onClick={handleAddToSelection}
                className="w-full py-4 px-6 bg-[#1c1a16] text-[#fcfaf5] text-[11px] font-normal tracking-[0.26em] uppercase hover:bg-[#8e7142] transition-colors flex items-center justify-center gap-2.5"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>ADDED TO INQUIRY SELECTION</span>
                  </>
                ) : (
                  <span>ADD TO INQUIRY BAG</span>
                )}
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 px-6 border border-[#1c1a16] bg-transparent text-[#1c1a16] text-[11px] font-normal tracking-[0.24em] uppercase hover:bg-[#f7f3eb] transition-colors flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>INQUIRE LIVE GOLD PRICE ON WHATSAPP</span>
              </a>
            </div>

            {/* Aurelle Assurance Rows */}
            <div className="pt-6 border-t border-[#ddd4c4] space-y-3 text-[13px] text-[#6f675a]">
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-[#8e7142] shrink-0" strokeWidth={1.5} />
                <span>Pay strictly for the gold — zero making, polish, wastage, or labour charges</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#8e7142] shrink-0" strokeWidth={1.5} />
                <span>84% Pure Gold Back Guarantee & full purity verification at our Lahore atelier</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8e7142] shrink-0" strokeWidth={1.5} />
                <span>
                  Showroom: {BRAND.address} ·{' '}
                  <a href={BRAND.phoneHref} className="underline hover:text-[#1c1a16]">
                    {BRAND.phone}
                  </a>
                </span>
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* THE PARTICULARS Band (Exact Aurelle PDP Detail Band) */}
      <section className="bg-[#f7f3eb] border-y border-[#ddd4c4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="eyebrow">THE PARTICULARS</p>
              <h3 className="font-serif text-[36px] leading-[1.15] text-[#1c1a16]">
                Craftsmanship &amp; details
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#6f675a]">
                Shaped, set, and finished by hand in our Suha Bazar atelier in Lahore.
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-[#ddd4c4] pt-6 lg:pt-0 lg:pl-12">
              <div className="space-y-1.5">
                <p className="eyebrow">PURITY &amp; METAL</p>
                <p className="font-serif text-[22px] text-[#1c1a16]">{product.karat}</p>
              </div>
              <div className="space-y-1.5">
                <p className="eyebrow">GEMSTONES &amp; ACCENTS</p>
                <p className="font-serif text-[22px] text-[#1c1a16]">{product.stones}</p>
              </div>
              <div className="sm:col-span-2 space-y-1.5 pt-4 border-t border-[#ddd4c4]">
                <p className="eyebrow">ARTISAN NOTES</p>
                <p className="text-[14px] leading-[1.75] text-[#6f675a]">
                  {product.designDetails}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WEAR IT WITH (Exact Aurelle PDP Cross-Sell Grid) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow mb-2">WEAR IT WITH</p>
            <h3 className="font-serif text-[36px] leading-[1.15] text-[#1c1a16]">
              Complementary pieces
            </h3>
          </div>
          <Link to="/shop" className="link-editorial text-[#1c1a16]">
            VIEW ALL
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {related.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Fullscreen Image Lightbox */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-[#141414]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoomed view"
            className="absolute top-6 right-6 p-2.5 border border-[#fcfaf5]/30 text-[#fcfaf5] hover:bg-[#fcfaf5] hover:text-[#1c1a16] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={product.image}
            alt={product.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] object-contain border border-[#ddd4c4]/25"
          />
        </div>
      )}
    </div>
  );
};
