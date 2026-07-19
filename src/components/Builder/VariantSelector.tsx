import React from 'react';
import styles from './VariantSelector.module.css';
import type { ProductVariant } from '../../types';

interface VariantSelectorProps {
  variants: ProductVariant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
  productName: string;
}

export const VariantSelector: React.FC<VariantSelectorProps> = React.memo(
  ({ variants, activeVariantId, onSelect, productName }) => {
    return (
      <div
        className={styles.container}
        role="radiogroup"
        aria-label={`Color options for ${productName}`}
      >
        {variants.map((variant) => {
          const isActive = variant.id === activeVariantId;

          return (
            <button
              key={variant.id}
              className={`${styles.chip} ${isActive ? styles.active : ''}`}
              onClick={() => onSelect(variant.id)}
              role="radio"
              aria-checked={isActive}
              aria-label={variant.color}
              type="button"
              title={variant.color}
            >
              {/* Use actual product variant image as thumbnail */}
              <img
                src={variant.image}
                alt={variant.color}
                className={styles.swatchImage}
              />
              <span className={styles.label}>{variant.color}</span>
            </button>
          );
        })}
      </div>
    );
  }
);

VariantSelector.displayName = 'VariantSelector';
