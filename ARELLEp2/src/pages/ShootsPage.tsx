import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { HNJ_BRAND, MODEL_SHOOTS } from '../data/hnjData';
import { Reveal } from '../components/Reveal';

export const ShootsPage: React.FC = () => {
  const { seriesId } = useParams<{ seriesId?: string }>();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSrc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxSrc]);

  // Individual Model Shoot Full Gallery (/shoots/:seriesId)
  if (seriesId) {
    const series = MODEL_SHOOTS.find((s) => s.seriesId === seriesId);
    if (!series) {
      return (
        <div className="pt-40 pb-28 px-5 text-center space-y-5">
          <h1 className="heading-section text-[44px]">Shoot series not found.</h1>
          <Link to="/shoots" className="pill-dark">
            BACK TO SHOOTS
          </Link>
        </div>
      );
    }

    const photos = Array.from(
      { length: series.galleryCount },
      (_, idx) => `/images/shoots/${series.folderName}/${idx + 1}.webp`
    );

    return (
      <div className="bg-white text-[#181514]">
        <section className="relative overflow-hidden bg-[#0c0c0c] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
          <img
            src={photos[0]}
            alt={series.modelName}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/80 via-[#0c0c0c]/65 to-[#0c0c0c]" />

          <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12 text-center space-y-4">
            <Link
              to="/shoots"
              className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-[#c5a880] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Model Shoot Series</span>
            </Link>
            <h1 className="heading-hero text-[46px] sm:text-[64px] text-white">
              {series.modelName}
            </h1>
            <p className="mx-auto max-w-2xl text-[15px] sm:text-[16px] leading-relaxed text-[#d6d3d1]/85">
              {series.description}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightboxSrc(src)}
                className={`group overflow-hidden rounded-2xl bg-[#f5f3f0] border border-[#d6d3d1]/70 cursor-zoom-in ${
                  i % 6 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={src}
                  alt={`${series.modelName} look ${i + 1}`}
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
            className="fixed inset-0 z-50 bg-[#0c0c0c]/92 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close expanded image"
              className="absolute top-6 right-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0c0c0c]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc}
              alt={series.modelName}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain"
            />
          </div>
        )}
      </div>
    );
  }

  // Main Shoots Overview Page (/shoots — Verbatim HNJ Copy & All 4 Models)
  return (
    <div className="bg-white text-[#181514]">
      <section className="relative overflow-hidden bg-[#0c0c0c] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <img
          src="/images/editorial/bridal-portrait.png"
          alt="Haroon Nadeem Jewellers Model Shoots"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/80 via-[#0c0c0c]/65 to-[#0c0c0c]" />

        <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12 text-center space-y-4">
          <p className="label-kicker text-[#c5a880]">SHOWCASE</p>
          <h1 className="heading-hero text-[46px] sm:text-[64px] lg:text-[72px] text-white">
            {HNJ_BRAND.shootsHeading}
          </h1>
          <p className="mx-auto max-w-2xl text-[15px] sm:text-[16px] leading-relaxed text-[#d6d3d1]/85">
            {HNJ_BRAND.shootsIntro}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28 space-y-24">
        {MODEL_SHOOTS.map((series) => {
          const previews = Array.from({ length: Math.min(series.previewCount, 5) }, (_, idx) =>
            idx === 0 ? series.coverImage : `/images/shoots/${series.folderName}/${idx + 1}.webp`
          );

          return (
            <Reveal
              key={series.seriesId}
              className="pb-20 border-b border-[#d6d3d1] last:border-b-0 last:pb-0 space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <p className="label-kicker text-[#c5a880]">
                    EDITORIAL SERIES · {series.galleryCount} IMAGES
                  </p>
                  <h2 className="heading-section text-[40px] sm:text-[52px] text-[#181514]">
                    <Link
                      to={`/shoots/${series.seriesId}`}
                      className="hover:text-[#8a847c] transition-colors"
                    >
                      {series.modelName}
                    </Link>
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#474744]">{series.description}</p>
                </div>

                <Link
                  to={`/shoots/${series.seriesId}`}
                  className="pill-dark self-start md:self-end shrink-0"
                >
                  <span>View More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Bento Preview Grid matching HNJ's real Shoot Series layout */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {previews.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightboxSrc(src)}
                    className={`group overflow-hidden rounded-2xl bg-[#f5f3f0] border border-[#d6d3d1]/70 cursor-zoom-in ${
                      idx === 0 && previews.length >= 5
                        ? 'col-span-2 row-span-2 aspect-square'
                        : 'aspect-[3/4]'
                    }`}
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
            </Reveal>
          );
        })}
      </section>

      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 bg-[#0c0c0c]/92 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close expanded image"
            className="absolute top-6 right-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0c0c0c]"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Model shoot photo"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
};
