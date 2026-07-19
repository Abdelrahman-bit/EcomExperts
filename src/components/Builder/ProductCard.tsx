import React, { useCallback, useMemo } from 'react';
import styles from './ProductCard.module.css';
import { DiscountBadge } from './DiscountBadge';
import { PriceDisplay } from './PriceDisplay';
import { QuantityStepper } from './QuantityStepper';
import { VariantSelector } from './VariantSelector';
import { useBundleState } from '../../context/BundleContext';
import { useBundleActions } from '../../hooks/useBundleActions';
import { makeSelectionKey } from '../../utils/selectionHelpers';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(({ product }) => {
  const state = useBundleState();
  const { increment, decrement, setActiveVariant } = useBundleActions();

  const activeVariantId = product.variants
    ? state.activeVariants[product.id] ?? product.variants[0].id
    : undefined;

  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
  const selectionKey = makeSelectionKey(product.id, activeVariantId);
  const quantity = state.selections[selectionKey]?.quantity ?? 0;

  const isSelected = useMemo(() => {
    if (!product.variants) return quantity > 0;
    return product.variants.some((v) => {
      const key = makeSelectionKey(product.id, v.id);
      return (state.selections[key]?.quantity ?? 0) > 0;
    });
  }, [product, state.selections, quantity]);

  const displayImage = activeVariant?.image ?? product.image;

  const handleIncrement = useCallback(() => {
    increment(product.id, activeVariantId);
  }, [increment, product.id, activeVariantId]);

  const handleDecrement = useCallback(() => {
    decrement(product.id, activeVariantId);
  }, [decrement, product.id, activeVariantId]);

  const handleVariantSelect = useCallback(
    (variantId: string) => {
      setActiveVariant(product.id, variantId);
    },
    [setActiveVariant, product.id]
  );

  return (
    <article
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      id={`product-card-${product.id}`}
    >
      {/* Badge */}
      {product.badge && (
        <div className={styles.badgeWrapper}>
          <DiscountBadge text={product.badge} />
        </div>
      )}

      {/* LEFT: Product Image */}
      {displayImage && (
        <div className={styles.imageWrapper}>
          <img
            src={displayImage}
            alt={product.name}
            className={styles.productImage}
            loading="lazy"
          />
        </div>
      )}

      {/* RIGHT: Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        {product.learnMoreUrl && (
          <a href={product.learnMoreUrl} className={styles.learnMore}>
            Learn More
          </a>
        )}

        {/* Variant Selector — uses product images, not solid colors */}
        {product.variants && product.variants.length > 1 && activeVariantId && (
          <VariantSelector
            variants={product.variants}
            activeVariantId={activeVariantId}
            onSelect={handleVariantSelect}
            productName={product.name}
          />
        )}

        {/* Stepper + Price */}
        <div className={styles.bottomRow}>
          {product.category === 'plan' ? (
            <button
              className={`${styles.planButton} ${quantity > 0 ? styles.selected : ''}`}
              onClick={quantity > 0 ? handleDecrement : handleIncrement}
              type="button"
            >
              {quantity > 0 ? 'Selected' : 'Select'}
            </button>
          ) : (
            <QuantityStepper
              quantity={quantity}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              id={`stepper-${product.id}`}
            />
          )}
          <PriceDisplay
            active={product.pricing.active}
            compare={product.pricing.compare}
            quantity={1}
            isMonthly={product.pricing.isMonthly}
            isFree={product.pricing.isFree}
          />
        </div>
      </div>
    </article>
  );
});

ProductCard.displayName = 'ProductCard';
