import React, { useRef, useEffect, useState } from 'react';
import styles from './AccordionStep.module.css';
import { ChevronDown, ChevronUp, stepIcons } from '../Icons';
import type { StepConfig } from '../../types';

interface AccordionStepProps {
  step: StepConfig;
  isExpanded: boolean;
  selectedCount: number;
  onToggle: () => void;
  children: React.ReactNode;
}

export const AccordionStep: React.FC<AccordionStepProps> = ({
  step,
  isExpanded,
  selectedCount,
  onToggle,
  children,
}) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>(isExpanded ? 'none' : '0px');

  // Animate expand/collapse via max-height
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    if (isExpanded) {
      setMaxHeight(`${body.scrollHeight}px`);
      // After transition, switch to 'none' so inner content can grow dynamically
      const timer = setTimeout(() => setMaxHeight('none'), 400);
      return () => clearTimeout(timer);
    } else {
      // First set to explicit height, then next frame set to 0
      setMaxHeight(`${body.scrollHeight}px`);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setMaxHeight('0px');
        });
      });
    }
  }, [isExpanded]);

  const StepIcon = stepIcons[step.icon];

  return (
    <section
      className={`${styles.step} ${isExpanded ? styles.expanded : ''}`}
      id={`step-${step.id}`}
    >
      {/* Step Label */}
      <div className={styles.stepLabel}>{step.label}</div>

      {/* Header (clickable) */}
      <button
        className={styles.header}
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`step-body-${step.id}`}
        type="button"
      >
        <div className={styles.headerLeft}>
          {StepIcon && <StepIcon size={24} className={styles.stepIcon} />}
          <h2 className={styles.title}>{step.title}</h2>
        </div>

        <div className={styles.headerRight}>
          {selectedCount > 0 && (
            <span className={styles.selectedCount}>
              {selectedCount} selected
            </span>
          )}
          {isExpanded ? (
            <ChevronUp size={20} color="var(--color-blue-border)" />
          ) : (
            <ChevronDown size={20} />
          )}
        </div>
      </button>

      {/* Body (expandable) */}
      <div
        ref={bodyRef}
        className={styles.body}
        id={`step-body-${step.id}`}
        role="region"
        aria-labelledby={`step-header-${step.id}`}
        style={{ maxHeight, overflow: isExpanded && maxHeight === 'none' ? 'visible' : 'hidden' }}
      >
        <div className={styles.bodyInner}>
          {children}
        </div>
      </div>
    </section>
  );
};
