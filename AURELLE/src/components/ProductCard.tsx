import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../data/catalog';
import { useInquiry } from '../context/InquiryContext';
import { AURELLE_EASE } from './MotionPrimitives';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addItem } = useInquiry();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, delay: (index % 4) * 0.07, ease: AURELLE_EASE }}
      className="group flex flex-col"
    >
      {/* Aurelle Portrait Image Frame with Hover Action Overlay */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4]/60">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </Link>

        {/* Subtle Category / Weight Pill */}
        {product.weight && (
          <span className="pointer-events-none absolute top-3.5 left-3.5 bg-[#fcfaf5]/90 backdrop-blur-sm px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase text-[#1c1a16] border border-[#ddd4c4]/80">
            {product.weight}
          </span>
        )}

        {/* Aurelle Signature Slide-Up CTA Button */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
            className="w-full bg-[#fcfaf5]/95 backdrop-blur-md py-3 text-[10px] font-normal tracking-[0.24em] uppercase text-[#1c1a16] border border-[#ddd4c4] hover:bg-[#1c1a16] hover:text-[#fcfaf5] hover:border-[#1c1a16] transition-colors duration-300"
          >
            ADD TO INQUIRY
          </button>
        </div>
      </div>

      {/* Aurelle Minimalist Card Typography */}
      <div className="pt-4 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            to={`/product/${product.id}`}
            className="font-serif text-[21px] leading-[1.2] text-[#1c1a16] hover:text-[#8e7142] transition-colors"
          >
            {product.title}
          </Link>
        </div>

        <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#9a917f]">
          <span>{product.karat}</span>
          <span className="text-[#6f675a]">Zero Making</span>
        </div>
      </div>
    </motion.article>
  );
};
