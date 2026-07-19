import { useCallback } from 'react';
import { useBundleDispatch } from '../context/BundleContext';
import { makeSelectionKey } from '../utils/selectionHelpers';
import type { BundleState } from '../types';

const STORAGE_KEY = 'wyze-bundle-builder-state';

/**
 * Provides memoized action creators that wrap the raw dispatch.
 * Components call these helpers instead of constructing actions manually.
 */
export function useBundleActions() {
  const dispatch = useBundleDispatch();

  const setQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      const key = makeSelectionKey(productId, variantId);
      dispatch({ type: 'SET_QUANTITY', key, productId, variantId, quantity });
    },
    [dispatch]
  );

  const increment = useCallback(
    (productId: string, variantId?: string) => {
      const key = makeSelectionKey(productId, variantId);
      dispatch({ type: 'INCREMENT_QUANTITY', key, productId, variantId });
    },
    [dispatch]
  );

  const decrement = useCallback(
    (productId: string, variantId?: string) => {
      const key = makeSelectionKey(productId, variantId);
      dispatch({ type: 'DECREMENT_QUANTITY', key });
    },
    [dispatch]
  );

  const setActiveVariant = useCallback(
    (productId: string, variantId: string) => {
      dispatch({ type: 'SET_ACTIVE_VARIANT', productId, variantId });
    },
    [dispatch]
  );

  const setStep = useCallback(
    (step: number) => {
      dispatch({ type: 'SET_STEP', step });
    },
    [dispatch]
  );

  const nextStep = useCallback(() => {
    dispatch({ type: 'NEXT_STEP' });
  }, [dispatch]);

  const saveForLater = useCallback(
    (currentState: BundleState) => {
      const stateToSave = { ...currentState, savedAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      dispatch({ type: 'RESTORE_STATE', state: stateToSave });
    },
    [dispatch]
  );

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    dispatch({ type: 'RESET' });
  }, [dispatch]);

  return {
    setQuantity,
    increment,
    decrement,
    setActiveVariant,
    setStep,
    nextStep,
    saveForLater,
    reset,
  };
}
