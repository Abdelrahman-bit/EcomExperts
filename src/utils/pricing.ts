import type { SelectionEntry, Product } from '../types';

/**
 * Calculate the total active price for all selected items.
 * Monthly plan prices are included as-is (not multiplied by months).
 */
export function calculateActiveTotal(
  selections: Record<string, SelectionEntry>,
  productsMap: Map<string, Product>
): number {
  let total = 0;

  for (const [, entry] of Object.entries(selections)) {
    if (entry.quantity <= 0) continue;

    const product = productsMap.get(entry.productId);
    if (!product) continue;

    if (product.pricing.isFree) continue;

    total += product.pricing.active * entry.quantity;
  }

  return Math.round(total * 100) / 100;
}

/**
 * Calculate the total compare-at (original) price for all selected items.
 */
export function calculateCompareTotal(
  selections: Record<string, SelectionEntry>,
  productsMap: Map<string, Product>
): number {
  let total = 0;

  for (const [, entry] of Object.entries(selections)) {
    if (entry.quantity <= 0) continue;

    const product = productsMap.get(entry.productId);
    if (!product) continue;

    total += product.pricing.compare * entry.quantity;
  }

  return Math.round(total * 100) / 100;
}

/**
 * Calculate savings (compare total - active total).
 */
export function calculateSavings(
  selections: Record<string, SelectionEntry>,
  productsMap: Map<string, Product>
): number {
  const compare = calculateCompareTotal(selections, productsMap);
  const active = calculateActiveTotal(selections, productsMap);
  return Math.round((compare - active) * 100) / 100;
}

/**
 * Format a price for display.
 */
export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/**
 * Format a monthly price for display.
 */
export function formatMonthlyPrice(amount: number): string {
  return `$${amount.toFixed(2)}/mo`;
}
