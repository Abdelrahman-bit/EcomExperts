import React, { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import type { BundleState, BundleAction, Product, ProductsData } from '../types';
import { makeSelectionKey } from '../utils/selectionHelpers';
import productsData from '../data/products.json';

// ============================================================================
// Initial State — seeded from products.json preselected values
// ============================================================================

function buildInitialState(data: ProductsData): BundleState {
  const selections: BundleState['selections'] = {};
  const activeVariants: BundleState['activeVariants'] = {};

  for (const product of data.products) {
    // Set default active variant
    if (product.variants && product.variants.length > 0) {
      const defaultVariant = product.preselected?.variantId ?? product.variants[0].id;
      activeVariants[product.id] = defaultVariant;
    }

    // Seed preselected quantities
    if (product.preselected) {
      const key = makeSelectionKey(product.id, product.preselected.variantId);
      selections[key] = {
        productId: product.id,
        variantId: product.preselected.variantId,
        quantity: product.preselected.quantity,
      };
    }
  }

  return {
    activeStep: 1,
    selections,
    activeVariants,
  };
}

const initialState = buildInitialState(productsData as ProductsData);

// ============================================================================
// Reducer
// ============================================================================

function bundleReducer(state: BundleState, action: BundleAction): BundleState {
  switch (action.type) {
    case 'SET_QUANTITY': {
      const newSelections = { ...state.selections };
      if (action.quantity <= 0) {
        delete newSelections[action.key];
      } else {
        newSelections[action.key] = {
          productId: action.productId,
          variantId: action.variantId,
          quantity: action.quantity,
        };
      }
      return { ...state, selections: newSelections };
    }

    case 'INCREMENT_QUANTITY': {
      const existing = state.selections[action.key];
      const newQty = (existing?.quantity ?? 0) + 1;
      return {
        ...state,
        selections: {
          ...state.selections,
          [action.key]: {
            productId: action.productId,
            variantId: action.variantId,
            quantity: newQty,
          },
        },
      };
    }

    case 'DECREMENT_QUANTITY': {
      const existing = state.selections[action.key];
      if (!existing || existing.quantity <= 0) return state;

      const newQty = existing.quantity - 1;
      const newSelections = { ...state.selections };

      if (newQty <= 0) {
        delete newSelections[action.key];
      } else {
        newSelections[action.key] = { ...existing, quantity: newQty };
      }

      return { ...state, selections: newSelections };
    }

    case 'SET_ACTIVE_VARIANT': {
      return {
        ...state,
        activeVariants: {
          ...state.activeVariants,
          [action.productId]: action.variantId,
        },
      };
    }

    case 'SET_STEP': {
      return { ...state, activeStep: action.step };
    }

    case 'NEXT_STEP': {
      const next = Math.min(state.activeStep + 1, 4);
      return { ...state, activeStep: next };
    }

    case 'RESTORE_STATE': {
      return action.state;
    }

    case 'RESET': {
      return buildInitialState(productsData as ProductsData);
    }

    default:
      return state;
  }
}

// ============================================================================
// Contexts — Split read/write to prevent re-render cascade
// ============================================================================

const BundleStateContext = createContext<BundleState | null>(null);
const BundleDispatchContext = createContext<React.Dispatch<BundleAction> | null>(null);

// ============================================================================
// Provider
// ============================================================================

const STORAGE_KEY = 'wyze-bundle-builder-state';

export function BundleProvider({ children }: { children: React.ReactNode }) {
  // Check localStorage for saved state
  const savedState = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BundleState;
        // Basic validation — ensure it has the expected shape
        if (parsed.selections && parsed.activeVariants && typeof parsed.activeStep === 'number') {
          return parsed;
        }
      }
    } catch {
      // Corrupted state — ignore
    }
    return null;
  }, []);

  const [state, dispatch] = useReducer(bundleReducer, savedState ?? initialState);

  // Auto-save to localStorage whenever state changes
  useEffect(() => {
    if (state.savedAt) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  return (
    <BundleStateContext.Provider value={state}>
      <BundleDispatchContext.Provider value={dispatch}>
        {children}
      </BundleDispatchContext.Provider>
    </BundleStateContext.Provider>
  );
}

// ============================================================================
// Custom Hooks
// ============================================================================

export function useBundleState(): BundleState {
  const context = useContext(BundleStateContext);
  if (!context) {
    throw new Error('useBundleState must be used within a BundleProvider');
  }
  return context;
}

export function useBundleDispatch(): React.Dispatch<BundleAction> {
  const context = useContext(BundleDispatchContext);
  if (!context) {
    throw new Error('useBundleDispatch must be used within a BundleProvider');
  }
  return context;
}
