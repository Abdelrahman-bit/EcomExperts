// ============================================================================
// Product & Configuration Types
// ============================================================================

export interface ProductVariant {
  id: string;
  color: string;
  colorHex: string;
  image: string;
}

export interface ProductPricing {
  /** Per-unit active (discounted) price */
  active: number;
  /** Per-unit compare-at (original) price */
  compare: number;
  /** Whether the price is a monthly subscription */
  isMonthly?: boolean;
  /** Whether the item is free (e.g. Sense Hub, Fast Shipping) */
  isFree?: boolean;
}

export interface Product {
  id: string;
  /** Which accordion step this product belongs to (1–4) */
  stepId: number;
  /** Review panel grouping category */
  category: 'cameras' | 'sensors' | 'accessories' | 'plan';
  name: string;
  description: string;
  learnMoreUrl?: string;
  /** Discount badge text, e.g. "Save 22%" */
  badge?: string;
  /** Color/variant options — omitted for single-variant products */
  variants?: ProductVariant[];
  pricing: ProductPricing;
  /** Default product image path */
  image: string;
  /** Seed state for initial load matching the Figma design */
  preselected?: {
    variantId?: string;
    quantity: number;
  };
  /** Whether this product is required (e.g. Sense Hub) */
  isRequired?: boolean;
}

export interface StepConfig {
  id: number;
  /** e.g. "STEP 1 OF 4" */
  label: string;
  /** e.g. "Choose your cameras" */
  title: string;
  /** Icon component identifier */
  icon: 'camera' | 'shield' | 'sensor' | 'grid-dots';
  /** Text for the "Next: ..." button; omitted for the last step */
  nextLabel?: string;
}

// ============================================================================
// State Management Types
// ============================================================================

/**
 * Composite key for tracking variant-level quantities.
 * Format: `${productId}__${variantId}` or `${productId}__default`
 */
export type SelectionKey = string;

export interface SelectionEntry {
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface BundleState {
  /** Currently expanded accordion step (1–4) */
  activeStep: number;
  /** All selected items keyed by SelectionKey */
  selections: Record<SelectionKey, SelectionEntry>;
  /** Which variant is currently visually active per product */
  activeVariants: Record<string, string>;
  /** ISO timestamp of last save */
  savedAt?: string;
}

export type BundleAction =
  | { type: 'SET_QUANTITY'; key: SelectionKey; productId: string; variantId?: string; quantity: number }
  | { type: 'INCREMENT_QUANTITY'; key: SelectionKey; productId: string; variantId?: string }
  | { type: 'DECREMENT_QUANTITY'; key: SelectionKey }
  | { type: 'SET_ACTIVE_VARIANT'; productId: string; variantId: string }
  | { type: 'SET_STEP'; step: number }
  | { type: 'NEXT_STEP' }
  | { type: 'RESTORE_STATE'; state: BundleState }
  | { type: 'RESET' };

// ============================================================================
// Data Source Types
// ============================================================================

export interface ProductsData {
  steps: StepConfig[];
  products: Product[];
}
