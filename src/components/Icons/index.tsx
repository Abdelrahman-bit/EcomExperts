import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

/** Step 1 icon — Camera on monitor stand (outlined) */
export const CameraIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="4" y="3" width="16" height="13" rx="2" stroke={color} strokeWidth="1.5" />
    <circle cx="12" cy="9.5" r="3" stroke={color} strokeWidth="1.5" />
    <circle cx="12" cy="9.5" r="1" fill={color} />
    <line x1="8" y1="20" x2="16" y2="20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12" y1="16" x2="12" y2="20" stroke={color} strokeWidth="1.5" />
  </svg>
);

/** Step 2 icon — Shield (outlined) */
export const ShieldIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M12 3L4 7V11C4 15.97 7.44 20.64 12 22C16.56 20.64 20 15.97 20 11V7L12 3Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

/** Step 3 icon — Sensor / signal waves */
export const SensorIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="10" y="14" width="4" height="6" rx="1" stroke={color} strokeWidth="1.5" />
    <path d="M7.5 12.5C8.5 11 10 10 12 10C14 10 15.5 11 16.5 12.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5 10C6.5 7.5 9 6 12 6C15 6 17.5 7.5 19 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M2.5 7.5C4.5 4 8 2 12 2C16 2 19.5 4 21.5 7.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Step 4 icon — Grid dots (2×2 with connecting dots) */
export const GridDotsIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="7" cy="7" r="2.5" stroke={color} strokeWidth="1.5" />
    <circle cx="17" cy="7" r="2.5" stroke={color} strokeWidth="1.5" />
    <circle cx="7" cy="17" r="2.5" stroke={color} strokeWidth="1.5" />
    <circle cx="17" cy="17" r="2.5" stroke={color} strokeWidth="1.5" />
    <line x1="7" y1="9.5" x2="7" y2="14.5" stroke={color} strokeWidth="1" />
    <line x1="17" y1="9.5" x2="17" y2="14.5" stroke={color} strokeWidth="1" />
    <line x1="9.5" y1="7" x2="14.5" y2="7" stroke={color} strokeWidth="1" />
    <line x1="9.5" y1="17" x2="14.5" y2="17" stroke={color} strokeWidth="1" />
  </svg>
);

/** Chevron Down */
export const ChevronDown: React.FC<IconProps> = ({ size = 20, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 8L14 8L10 13L6 8Z" fill={color} />
  </svg>
);

/** Chevron Up */
export const ChevronUp: React.FC<IconProps> = ({ size = 20, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 13L14 13L10 8L6 13Z" fill={color} />
  </svg>
);

/** Minus icon for stepper */
export const MinusIcon: React.FC<IconProps> = ({ size = 16, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <line x1="3" y1="8" x2="13" y2="8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Plus icon for stepper */
export const PlusIcon: React.FC<IconProps> = ({ size = 16, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <line x1="3" y1="8" x2="13" y2="8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="8" y1="3" x2="8" y2="13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Step icon lookup */
export const stepIcons: Record<string, React.FC<IconProps>> = {
  'camera': CameraIcon,
  'shield': ShieldIcon,
  'sensor': SensorIcon,
  'grid-dots': GridDotsIcon,
};

/** Shipping Icon (Truck) */
export const ShippingIcon: React.FC<IconProps> = ({ size = 20, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M17 17C18.1046 17 19 16.1046 19 15C19 13.8954 18.1046 13 17 13C15.8954 13 15 13.8954 15 15C15 16.1046 15.8954 17 17 17Z" stroke={color} strokeWidth="1.5" />
    <path d="M7 17C8.10457 17 9 16.1046 9 15C9 13.8954 8.10457 13 7 13C5.89543 13 5 13.8954 5 15C5 16.1046 5.89543 17 7 17Z" stroke={color} strokeWidth="1.5" />
    <path d="M5 15H3V5C3 4.44772 3.44772 4 4 4H15V15H13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15 8H20.2C20.6 8 21 8.4 21.1 8.8L22.9 12.4C23 12.7 23 13 23 13.2V15H19" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Cam Unlimited Icon (shield / play button brand) */
export const CamUnlimitedIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="24" height="24" rx="4" fill="#1565C0" />
    <path d="M12 6L6 8.5V13C6 16.5 8.5 19.5 12 20.5C15.5 19.5 18 16.5 18 13V8.5L12 6Z" fill="#FFFFFF" />
    <path d="M10.5 9.5V14.5L15 12L10.5 9.5Z" fill="#1565C0" />
  </svg>
);

/** Satisfaction Guarantee Badge */
export const GuaranteeIcon: React.FC<IconProps> = ({ size = 56, className }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="28" cy="28" r="26" fill="#4E2FD2" />
    <circle cx="28" cy="28" r="23" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="3 2" />
    <text x="50%" y="38%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif">100%</text>
    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="800" fontFamily="sans-serif">WYZE</text>
    <text x="50%" y="64%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="4.5" fontWeight="600" fontFamily="sans-serif">GUARANTEE</text>
  </svg>
);
