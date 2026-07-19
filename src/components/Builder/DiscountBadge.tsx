import React from 'react';
import styles from './DiscountBadge.module.css';

interface DiscountBadgeProps {
  text: string;
}

export const DiscountBadge: React.FC<DiscountBadgeProps> = React.memo(({ text }) => (
  <span className={styles.badge}>{text}</span>
));

DiscountBadge.displayName = 'DiscountBadge';
