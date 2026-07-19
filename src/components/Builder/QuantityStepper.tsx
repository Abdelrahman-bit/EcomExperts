import React from 'react';
import styles from './QuantityStepper.module.css';
import { MinusIcon, PlusIcon } from '../Icons';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  /** Compact variant used in ReviewPanel */
  compact?: boolean;
  /** Unique ID for accessibility */
  id?: string;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = React.memo(
  ({ quantity, onIncrement, onDecrement, compact = false, id }) => {
    const containerClass = `${styles.stepper} ${compact ? styles.compact : ''}`;

    return (
      <div className={containerClass} role="group" aria-label="Quantity selector" id={id}>
        <button
          className={`${styles.btn} ${quantity <= 0 ? styles.disabled : ''}`}
          onClick={onDecrement}
          disabled={quantity <= 0}
          aria-label="Decrease quantity"
          type="button"
        >
          <MinusIcon size={compact ? 12 : 14} />
        </button>

        <span className={styles.count} aria-live="polite" aria-label={`Quantity: ${quantity}`}>
          {quantity}
        </span>

        <button
          className={styles.btn}
          onClick={onIncrement}
          aria-label="Increase quantity"
          type="button"
        >
          <PlusIcon size={compact ? 12 : 14} />
        </button>
      </div>
    );
  }
);

QuantityStepper.displayName = 'QuantityStepper';
