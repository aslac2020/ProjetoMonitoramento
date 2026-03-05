import React from 'react';

export const VespaIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Stylized Vespa/Wasp Icon */}
      <path d="M12 2L15 5L12 8L9 5L12 2Z" fill="currentColor" stroke="none" /> {/* Head */}
      <path d="M12 8C12 8 16 10 16 14C16 18 12 22 12 22C12 22 8 18 8 14C8 10 12 8 12 8Z" fill="currentColor" stroke="none" /> {/* Body */}
      <path d="M16 10C19 8 22 10 22 13C22 16 19 18 16 16" /> {/* Right Wing */}
      <path d="M8 10C5 8 2 10 2 13C2 16 5 18 8 16" /> {/* Left Wing */}
      <path d="M10 3L8 1" /> {/* Left Antenna */}
      <path d="M14 3L16 1" /> {/* Right Antenna */}
      <line x1="9" y1="14" x2="15" y2="14" stroke="black" strokeWidth="1" /> {/* Stripe 1 */}
      <line x1="8.5" y1="17" x2="15.5" y2="17" stroke="black" strokeWidth="1" /> {/* Stripe 2 */}
    </svg>
  );
};
