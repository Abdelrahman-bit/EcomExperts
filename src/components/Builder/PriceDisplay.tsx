import React from 'react';
import styles from './PriceDisplay.module.css';
import { formatPrice, formatMonthlyPrice } from '../../utils/pricing';

interface PriceDisplayProps {
  active: number;
  compare: number;
  quantity: number;
  isMonthly?: boolean;
  isFree?: boolean;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = React.memo(
  ({ active, compare, quantity, isMonthly, isFree }) => {
    const lineActive = isFree ? 0 : active * quantity;
    const lineCompare = compare * quantity;
    const showCompare = lineCompare > lineActive && !isFree;
    const formatter = isMonthly ? formatMonthlyPrice : formatPrice;

    return (
      <div className={styles.priceContainer}>
        {showCompare && (
          <span className={styles.comparePrice}>{formatter(lineCompare)}</span>
        )}
        <span className={`${styles.activePrice} ${isFree ? styles.freePrice : ''}`}>
          {isFree ? 'FREE' : formatter(lineActive)}
        </span>
      </div>
    );
  }
);

PriceDisplay.displayName = 'PriceDisplay';
