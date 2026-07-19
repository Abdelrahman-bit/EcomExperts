import React, { useMemo, useCallback } from 'react';
import styles from './Accordion.module.css';
import { AccordionStep } from './AccordionStep';
import { ProductGrid } from './ProductGrid';
import { NextButton } from './NextButton';
import { useBundleState } from '../../context/BundleContext';
import { useBundleActions } from '../../hooks/useBundleActions';
import { countSelectedInStep } from '../../utils/selectionHelpers';
import type { StepConfig, Product, ProductsData } from '../../types';
import productsData from '../../data/products.json';

const data = productsData as ProductsData;

export const Accordion: React.FC = () => {
  const state = useBundleState();
  const { setStep, nextStep } = useBundleActions();

  // Group products by stepId
  const productsByStep = useMemo(() => {
    const map = new Map<number, Product[]>();
    for (const product of data.products) {
      const existing = map.get(product.stepId) ?? [];
      existing.push(product);
      map.set(product.stepId, existing);
    }
    return map;
  }, []);

  // Get product IDs per step (for selection counting)
  const productIdsByStep = useMemo(() => {
    const map = new Map<number, string[]>();
    for (const [stepId, products] of productsByStep) {
      map.set(stepId, products.map((p) => p.id));
    }
    return map;
  }, [productsByStep]);

  const handleToggle = useCallback(
    (stepId: number) => {
      // Toggle: if already expanded, collapse (set to 0); otherwise expand
      setStep(state.activeStep === stepId ? 0 : stepId);
    },
    [state.activeStep, setStep]
  );

  return (
    <div className={styles.accordion}>
      {data.steps.map((step: StepConfig) => {
        const isExpanded = state.activeStep === step.id;
        const products = productsByStep.get(step.id) ?? [];
        const productIds = productIdsByStep.get(step.id) ?? [];
        const selectedCount = countSelectedInStep(state.selections, productIds);

        return (
          <AccordionStep
            key={step.id}
            step={step}
            isExpanded={isExpanded}
            selectedCount={selectedCount}
            onToggle={() => handleToggle(step.id)}
          >
            <ProductGrid products={products} />

            {step.nextLabel && isExpanded && (
              <div className={styles.nextWrapper}>
                <NextButton label={step.nextLabel} onClick={nextStep} />
              </div>
            )}
          </AccordionStep>
        );
      })}
    </div>
  );
};
