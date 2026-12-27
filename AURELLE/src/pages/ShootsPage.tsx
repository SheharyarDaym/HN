import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { SHOOT_SERIES } from '../data/catalog';
import { FadeReveal } from '../components/MotionPrimitives';

export const ShootsPage: React.FC = () => {
  const { seriesId } = useParams<{ seriesId?: string }>();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  if (seriesId) {
    const series = SHOOT_SERIES.find((s) => s.seriesId === seriesId);
    if (!series) {
      return (
        <div className="mx-auto max-w-3xl px-5 py-28 text-center space-y-5">
          <h1 className="font-serif text-[42px] text-[#1c1a16]">Campaign not found.</h1>
          <Link to="/shoots" className="link-editorial text-[#1c1a16]">
            RETURN TO SHOOTS
          </Link>
        </div>
      );
    }

    const images = Array.from(
      { length: series.galleryCount },
      (_, idx) => `/images/shoots/${series.folderName}/${idx + 1}.webp`
    );

    return (
      <div className="bg-[#fcfaf5] min-h-screen">
        <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20 space-y-5">
            <Link
              to="/shoots"
              className="inline-flex items-center gap-2 eyebrow text-[#6f675a] hover:text-[#1c1a16] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>ALL EDITORIAL SHOOTS</span>
            </Link>
            <p className="eyebrow text-[#8e7142]">{series.subtitle}</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] leading-[1.02] text-[#1c1a16]">
              {series.modelName}
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-2xl">
              {series.description}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightboxSrc(src)}
                className="group relative aspect-[3/4] overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4]/70 cursor-zoom-in"
              >
                <img
                  src={src}
                  alt={`${series.modelName} campaign frame ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>

        {lightboxSrc && (
          <div
            onClick={() => setLightboxSrc(null)}
            className="fixed inset-0 z-50 bg-[#141414]/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close image"
              className="absolute top-6 right-6 p-2.5 border border-[#fcfaf5]/30 text-[#fcfaf5] hover:bg-[#fcfaf5] hover:text-[#1c1a16]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc}
              alt="Campaign photograph"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[#fcfaf5] min-h-screen">
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <FadeReveal className="max-w-3xl space-y-4">
            <p className="eyebrow">EDITORIAL CAMPAIGNS</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] lg:text-[70px] leading-[1.02] text-[#1c1a16]">
              Model Shoot Series
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-2xl">
              Explore our signature editorial campaigns celebrating Haroon Nadeem Jewellers’
              heirloom craftsmanship across contemporary and bridal themes.
            </p>
          </FadeReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-20">
        {SHOOT_SERIES.map((series) => {
          const previews = Array.from(
            { length: Math.min(series.previewCount, 4) },
            (_, idx) => `/images/shoots/${series.folderName}/${idx + 1}.webp`
          );
          return (
            <FadeReveal
              key={series.seriesId}
              className="pb-16 border-b border-[#ddd4c4] last:border-b-0 last:pb-0 space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <p className="eyebrow text-[#8e7142]">{series.subtitle}</p>
                  <h2 className="font-serif text-[38px] sm:text-[48px] leading-[1.06] text-[#1c1a16]">
                    <Link
                      to={`/shoots/${series.seriesId}`}
                      className="hover:text-[#8e7142] transition-colors"
                    >
                      {series.modelName}
                    </Link>
                  </h2>
                  <p className="text-[14px] leading-[1.7] text-[#6f675a]">{series.description}</p>
                </div>

                <Link
                  to={`/shoots/${series.seriesId}`}
                  className="link-editorial text-[#1c1a16] self-start md:self-end shrink-0"
                >
                  <span>VIEW FULL GALLERY ({series.galleryCount})</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {previews.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightboxSrc(src)}
                    className="group aspect-[3/4] overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4]/70 cursor-zoom-in"
                  >
                    <img
                      src={src}
                      alt={`${series.modelName} preview ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </FadeReveal>
          );
        })}
      </section>

      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 bg-[#141414]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close image"
            className="absolute top-6 right-6 p-2.5 border border-[#fcfaf5]/30 text-[#fcfaf5]"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Campaign photograph"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      )}
    </div>
  );
};
