import React from 'react';

export default function CRMPreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" className="bg-[#111] p-6">
      <rect x="15" y="40" width="18" height="20" fill="none" stroke="#2D6BFF" strokeWidth="1.5" rx="3"></rect>
      <rect x="41" y="40" width="18" height="20" fill="none" stroke="#5B8EFF" strokeWidth="1.5" rx="3"></rect>
      <rect x="67" y="40" width="18" height="20" fill="none" stroke="#2D6BFF" strokeWidth="1.5" rx="3"></rect>
      <line x1="33" y1="50" x2="41" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" className="animate-pulse"></line>
      <line x1="59" y1="50" x2="67" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"></line>
    </svg>
  );
}
