import React from 'react';
import styles from './NextButton.module.css';

interface NextButtonProps {
  label: string;
  onClick: () => void;
}

export const NextButton: React.FC<NextButtonProps> = React.memo(({ label, onClick }) => (
  <button className={styles.nextBtn} onClick={onClick} type="button">
    <span>{label}</span>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
));

NextButton.displayName = 'NextButton';
