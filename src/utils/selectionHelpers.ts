import type { SelectionKey } from '../types';

/**
 * Generate a composite selection key from product + variant IDs.
 * Format: "productId__variantId" or "productId__default"
 */
export function makeSelectionKey(productId: string, variantId?: string): SelectionKey {
  return `${productId}__${variantId ?? 'default'}`;
}

/**
 * Parse a selection key back into its product and variant parts.
 */
export function parseSelectionKey(key: SelectionKey): { productId: string; variantId: string } {
  const [productId, variantId] = key.split('__');
  return { productId, variantId };
}

/**
 * Count distinct products with qty > 0 in a given step.
 * A product counts as "selected" if ANY of its variants has qty > 0.
 */
export function countSelectedInStep(
  selections: Record<SelectionKey, { productId: string; quantity: number }>,
  productIdsInStep: string[]
): number {
  const selectedProductIds = new Set<string>();

  for (const [, entry] of Object.entries(selections)) {
    if (entry.quantity > 0 && productIdsInStep.includes(entry.productId)) {
      selectedProductIds.add(entry.productId);
    }
  }

  return selectedProductIds.size;
}
