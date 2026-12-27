import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { JewelryItem } from '../data/hnjData';
import { LUXURY_EASE } from './Reveal';

export const ProductCard: React.FC<{ item: JewelryItem; index?: number }> = ({
  item,
  index = 0,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay: (index % 4) * 0.07, ease: LUXURY_EASE }}
      className="group"
    >
      <Link to={`/catalogue/${item.slug}`} className="block">
        {/* Multi-Angle Hover Image Frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f5f3f0] border border-[#d6d3d1]/65">
          {/* Primary Studio Hero Shot */}
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
          />

          {/* Secondary Zoomed Macro Detail Shot on Hover */}
          <img
            src={item.hoverImage}
            alt={`${item.title} macro detail`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 scale-[1.06] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
          />

          {/* Top-Left Category / Weight Pill Badge */}
          <span className="absolute top-3.5 left-3.5 rounded-full bg-[#181514]/82 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-white">
            {item.badge}
          </span>

          {/* Top-Right Multi-Angle Indicator */}
          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-white/88 backdrop-blur-md px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[#181514]">
            <Layers className="w-3 h-3 text-[#c5a880]" />
            <span>{item.gallery.length} Views</span>
          </span>

          {/* Hover Floating Arrow Pill */}
          <span className="absolute bottom-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#181514] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-md">
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
          </span>
        </div>

        {/* Exact aurelle.framer.ai Card Typography */}
        <div className="pt-4 space-y-1.5">
          <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#8a847c]">
            {item.category}
          </p>
          <h3 className="font-serif text-[24px] font-medium leading-[1.15] tracking-[-0.02em] text-[#181514] group-hover:text-[#8a847c] transition-colors">
            {item.title}
          </h3>
          <p className="text-[13px] text-[#777774] line-clamp-1">{item.materialSummary}</p>
          <div className="pt-1 flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#181514]">{item.weightLabel}</span>
            <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#c5a880]">
              Zero Making
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};
