import React, { useMemo } from 'react';
import styles from './ReviewPanel.module.css';
import { useBundleActions } from '../../hooks/useBundleActions';
import { useProductsMap } from '../../hooks/useProductsMap';
import { useReviewItems, type ReviewItem } from '../../hooks/useReviewItems';
import { PriceDisplay } from '../Builder/PriceDisplay';
import { QuantityStepper } from '../Builder/QuantityStepper';
import { ShippingIcon, CamUnlimitedIcon } from '../Icons';
import { formatPrice } from '../../utils/pricing';

export const ReviewPanel: React.FC = () => {
  const { increment, decrement } = useBundleActions();
  const productsMap = useProductsMap();
  const reviewData = useReviewItems(productsMap);

  // Calculate totals
  const totals = useMemo(() => {
    let activeTotal = 0;
    let compareTotal = 0;

    (Object.values(reviewData) as ReviewItem[][]).forEach((list) => {
      list.forEach(({ product, quantity }) => {
        // Free items are 0 active, but retain compare price
        const activeUnit = product.pricing.isFree ? 0 : product.pricing.active;
        activeTotal += activeUnit * quantity;
        compareTotal += product.pricing.compare * quantity;
      });
    });

    const savings = Math.max(0, compareTotal - activeTotal);
    const financeMonthly = Math.max(5.99, activeTotal * 0.10215);

    return {
      activeTotal,
      compareTotal,
      savings,
      financeMonthly,
    };
  }, [reviewData]);

  const hasItems = useMemo(() => {
    return (Object.values(reviewData) as ReviewItem[][]).some((list) => list.length > 0);
  }, [reviewData]);

  const handleCheckout = () => {
    alert(`Thank you! Proceeding to checkout with total: ${formatPrice(totals.activeTotal)}`);
  };

  return (
    <aside className={styles.panel} aria-label="Order summary">
      {hasItems ? (
        <div className={styles.panelContent}>
          {/* Left Section: Header, selected items list, shipping badge */}
          <div className={styles.leftColumn}>
            <div className={styles.header}>
              <h2 className={styles.title}>Your security system</h2>
              <p className={styles.subtitle}>
                Review your personalized protection system designed to keep what matters most safe.
              </p>
            </div>

            {/* Grouped Selected Items List */}
            <div className={styles.itemsList}>
              {(Object.entries(reviewData) as [string, ReviewItem[]][]).map(([category, items]) => {
                if (items.length === 0) return null;

                return (
                  <div key={category} className={styles.categorySection}>
                    <h3 className={styles.categoryHeader}>{category}</h3>
                    <div className={styles.categoryItems}>
                      {items.map(({ key, product, variantId, variantLabel, quantity }) => {
                        const variant = product.variants?.find((v) => v.id === variantId);
                        const displayImage = variant?.image || product.image;
                        const displayName = variantLabel
                          ? `${product.name} - ${variantLabel}`
                          : product.name;

                        return (
                          <div key={key} className={styles.itemRow}>
                            {/* Thumbnail in white container */}
                            <div className={styles.thumbnailWrapper}>
                              {product.category === 'plan' ? (
                                <CamUnlimitedIcon size={24} />
                              ) : displayImage ? (
                                <img src={displayImage} alt={displayName} className={styles.thumbnail} />
                              ) : null}
                            </div>

                            {/* Info Column */}
                            <div className={styles.itemInfo}>
                              <div className={styles.itemName}>{displayName}</div>
                            </div>

                            {/* Stepper + Price Column */}
                            <div className={styles.itemActions}>
                              {product.category !== 'plan' && (
                                <QuantityStepper
                                  quantity={quantity}
                                  onIncrement={() => increment(product.id, variantId)}
                                  onDecrement={() => decrement(product.id, variantId)}
                                  compact
                                />
                              )}
                              <div className={styles.priceWrapper}>
                                <PriceDisplay
                                  active={product.pricing.active}
                                  compare={product.pricing.compare}
                                  quantity={quantity}
                                  isMonthly={product.pricing.isMonthly}
                                  isFree={product.pricing.isFree}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Fast Shipping Promo (Transparent Row with White Icon box) */}
            <div className={styles.shippingBadge}>
              <div className={styles.shippingLeft}>
                <div className={styles.iconBox}>
                  <ShippingIcon size={18} className={styles.shippingIcon} />
                </div>
                <span className={styles.shippingText}>Fast Shipping</span>
              </div>
              <div className={styles.shippingRight}>
                <span className={styles.shippingCompare}>$5.99</span>
                <span className={styles.shippingActive}>FREE</span>
              </div>
            </div>
          </div>

          {/* Right Section: Satisfaction guarantee, pricing block, savings banner, and CTA buttons */}
          <div className={styles.rightColumn}>
            {/* Guarantee Seal + Pricing Block */}
            <div className={styles.summaryContainer}>
              {/* Satisfaction guarantee badge and returns policy */}
              <div className={styles.guaranteeBlock}>
                <div className={styles.guaranteeBadgeBox}>
                  <img
                    src="/images/badges/100-badge.png"
                    alt="100% satisfaction guarantee"
                    className={styles.guaranteeBadgeImg}
                  />
                </div>
                <div className={styles.guaranteeText}>
                  <h4 className={styles.guaranteeTitle}>30-day hassle-free returns</h4>
                  <p className={styles.guaranteeDesc}>
                    If you're not totally in love with the product, we will refund you 100%.
                  </p>
                </div>
              </div>
              
              {/* Financing pill + totals stacked */}
              <div className={styles.pricingBlock}>
                <div className={styles.financePill}>
                  as low as {formatPrice(totals.financeMonthly)}/mo
                </div>
                <div className={styles.totalsStack}>
                  {totals.compareTotal > totals.activeTotal && (
                    <span className={styles.totalCompare}>
                      {formatPrice(totals.compareTotal)}
                    </span>
                  )}
                  <span className={styles.totalActive}>
                    {formatPrice(totals.activeTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* Centered savings text, NO green background boxes */}
            {totals.savings > 0 && (
              <div className={styles.savingsBanner}>
                Congrats! You're saving {formatPrice(totals.savings)} on your security bundle!
              </div>
            )}

            {/* Footer Checkout Button & Save Link */}
            <div className={styles.footer}>
              <button className={styles.checkoutBtn} onClick={handleCheckout} type="button">
                Checkout
              </button>
              <button className={styles.saveLaterBtn} type="button">
                Save my system for later
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <h2 className={styles.title}>Your security system</h2>
            <p className={styles.subtitle}>
              Review your personalized protection system designed to keep what matters most safe.
            </p>
          </div>
          <div className={styles.emptyState}>
            <p>Your security system is empty.</p>
            <p className={styles.emptySubtext}>Select items from the list on the left to build your custom bundle.</p>
          </div>
        </>
      )}
    </aside>
  );
};
