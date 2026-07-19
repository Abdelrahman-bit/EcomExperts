import { useMemo } from 'react';
import type { Product, ProductsData } from '../types';
import productsData from '../data/products.json';

/**
 * Provides a memoized Map of productId → Product for O(1) lookups.
 * Used by pricing utilities and the review panel.
 */
export function useProductsMap(): Map<string, Product> {
  return useMemo(() => {
    const map = new Map<string, Product>();
    for (const product of (productsData as ProductsData).products) {
      map.set(product.id, product);
    }
    return map;
  }, []);
}
