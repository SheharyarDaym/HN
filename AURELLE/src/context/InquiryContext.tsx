import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '../data/catalog';

export interface BagItem {
  product: Product;
  note?: string;
  quantity: number;
}

interface InquiryContextValue {
  items: BagItem[];
  isOpen: boolean;
  isSearchOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addItem: (product: Product, note?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearBag: () => void;
  totalCount: number;
}

const InquiryContext = createContext<InquiryContextValue | undefined>(undefined);

const STORAGE_KEY = 'hnj_inquiry_bag_v1';

export const InquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota issues
    }
  }, [items]);

  const addItem = (product: Product, note?: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1, note: note ?? i.note }
            : i
        );
      }
      return [...prev, { product, note, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearBag = () => setItems([]);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <InquiryContext.Provider
      value={{
        items,
        isOpen,
        isSearchOpen,
        openBag: () => setIsOpen(true),
        closeBag: () => setIsOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearBag,
        totalCount,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
};

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error('useInquiry must be used within InquiryProvider');
  return ctx;
}
