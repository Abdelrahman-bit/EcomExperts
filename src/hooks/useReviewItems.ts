import { useMemo } from 'react';
import { useBundleState } from '../context/BundleContext';
import { parseSelectionKey } from '../utils/selectionHelpers';
import type { Product, SelectionEntry } from '../types';

export interface ReviewItem {
  key: string;
  product: Product;
  variantId?: string;
  variantLabel?: string;
  quantity: number;
  lineTotal: number;
}

export interface ReviewData {
  /** Grouped review items by category */
  cameras: ReviewItem[];
  sensors: ReviewItem[];
  accessories: ReviewItem[];
  plan: ReviewItem[];
}

/**
 * Derives review panel data from the current bundle state.
 * Returns items grouped by category, each with computed line totals.
 */
export function useReviewItems(productsMap: Map<string, Product>): ReviewData {
  const { selections } = useBundleState();

  return useMemo(() => {
    const result: ReviewData = {
      cameras: [],
      sensors: [],
      accessories: [],
      plan: [],
    };

    for (const [key, entry] of Object.entries(selections) as [string, SelectionEntry][]) {
      if (entry.quantity <= 0) continue;

      const product = productsMap.get(entry.productId);
      if (!product) continue;

      const { variantId } = parseSelectionKey(key);
      const variant = product.variants?.find((v) => v.id === variantId);

      const lineTotal = product.pricing.isFree
        ? 0
        : Math.round(product.pricing.active * entry.quantity * 100) / 100;

      const item: ReviewItem = {
        key,
        product,
        variantId: variantId !== 'default' ? variantId : undefined,
        variantLabel: variant?.color,
        quantity: entry.quantity,
        lineTotal,
      };

      result[product.category].push(item);
    }

    return result;
  }, [selections, productsMap]);
}
