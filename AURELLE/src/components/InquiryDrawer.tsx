import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/catalog';
import { useInquiry } from '../context/InquiryContext';
import { AURELLE_EASE } from './MotionPrimitives';

export const InquiryDrawer: React.FC = () => {
  const { items, isOpen, closeBag, removeItem, updateQuantity, clearBag } = useInquiry();

  const buildWhatsAppMessage = () => {
    const lines = [
      'Assalam-o-Alaikum Haroon Nadeem Jewellers,',
      'I would like to inquire about current gold weight and pricing for the following pieces:',
      '',
      ...items.map(
        (i, idx) =>
          `${idx + 1}. ${i.product.title} (${i.product.sku} · ${i.product.category} · ${i.product.karat}${
            i.product.weight ? ` · ${i.product.weight}` : ''
          }) × ${i.quantity}`
      ),
      '',
      'Please share availability and showroom appointment details.',
    ];
    return lines.join('\n');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeBag}
            className="fixed inset-0 z-50 bg-[#141414]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: AURELLE_EASE }}
            aria-label="Inquiry Selection Bag"
            className="fixed inset-y-0 right-0 z-50 w-full max-w-[440px] bg-[#fcfaf5] border-l border-[#ddd4c4] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#ddd4c4]">
              <div>
                <p className="eyebrow">BESPOKE SELECTION</p>
                <h3 className="font-serif text-[26px] leading-tight text-[#1c1a16]">
                  Your Inquiry Bag
                </h3>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close inquiry bag"
                className="p-2 text-[#1c1a16] hover:text-[#8e7142] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-5">
                  <p className="font-serif text-[26px] text-[#1c1a16]">
                    Your selection is empty.
                  </p>
                  <p className="text-[14px] text-[#6f675a] max-w-xs leading-relaxed">
                    Add pieces from our 21K pure gold & diamond collections to request live daily
                    gold weight, pricing, or a private showroom viewing.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeBag}
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-[#1c1a16] text-[#fcfaf5] text-[11px] tracking-[0.24em] uppercase hover:bg-[#8e7142] transition-colors"
                  >
                    EXPLORE CATALOGUE
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#ddd4c4]">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={closeBag}
                        className="w-20 h-24 shrink-0 overflow-hidden bg-[#f7f3eb] border border-[#ddd4c4]"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${product.id}`}
                              onClick={closeBag}
                              className="font-serif text-[19px] leading-snug text-[#1c1a16] hover:text-[#8e7142] transition-colors"
                            >
                              {product.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.title}`}
                              className="text-[#9a917f] hover:text-[#1c1a16] p-0.5"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="text-[11px] tracking-[0.16em] uppercase text-[#9a917f] mt-0.5">
                            {product.sku} · {product.karat}
                          </p>
                          {product.weight && (
                            <p className="text-[12px] text-[#6f675a] mt-0.5">{product.weight}</p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#ddd4c4]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, -1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[#6f675a] hover:text-[#1c1a16]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-[12px] text-[#1c1a16]">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[#6f675a] hover:text-[#1c1a16]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-[11px] tracking-[0.14em] uppercase text-[#8e7142]">
                            Zero Making
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#ddd4c4] bg-[#f7f3eb] space-y-3">
                <div className="flex items-center justify-between text-[12px] text-[#6f675a]">
                  <span>Pricing Basis</span>
                  <span className="text-[#1c1a16]">Live Daily Gold Rate · Zero Making</span>
                </div>

                <a
                  href={getWhatsAppUrl(buildWhatsAppMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 bg-[#1c1a16] text-[#fcfaf5] text-[11px] tracking-[0.24em] uppercase hover:bg-[#8e7142] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  <span>INQUIRE ON WHATSAPP</span>
                </a>

                <div className="flex items-center justify-between pt-1">
                  <Link
                    to="/contact"
                    onClick={closeBag}
                    className="text-[11px] tracking-[0.2em] uppercase text-[#1c1a16] border-b border-[#1c1a16]/50 pb-0.5 hover:text-[#8e7142] hover:border-[#8e7142] transition-colors"
                  >
                    BOOK SHOWROOM VIEWING
                  </Link>
                  <button
                    type="button"
                    onClick={clearBag}
                    className="text-[11px] tracking-[0.18em] uppercase text-[#9a917f] hover:text-[#1c1a16] transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                <p className="text-[11px] text-[#9a917f] pt-1">
                  Showroom: {BRAND.shortAddress} · {BRAND.phone}
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
