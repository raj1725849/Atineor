import React from 'react';

export default function AIAutomationPreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" className="bg-[#111] p-6">
      <circle cx="20" cy="50" r="4" fill="#2D6BFF"></circle>
      <circle cx="50" cy="25" r="5" fill="#5B8EFF" className="animate-pulse"></circle>
      <circle cx="50" cy="75" r="4" fill="#5B8EFF"></circle>
      <circle cx="80" cy="50" r="5" fill="#2D6BFF"></circle>
      <line x1="20" y1="50" x2="50" y2="25" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
      <line x1="20" y1="50" x2="50" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
      <line x1="50" y1="25" x2="80" y2="50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
      <line x1="50" y1="75" x2="80" y2="50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
    </svg>
  );
}
