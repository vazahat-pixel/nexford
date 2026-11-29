import React from 'react';

export function AmbientOrbs() {
  return (
    <div
      className="ambient-orbs fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Orb 1: Royal Indigo */}
      <div
        className="animate-orb-1 absolute -top-[10%] left-[15%] w-[550px] h-[550px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, rgba(79, 70, 229, 0) 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Orb 2: Warm Amber / Sunset Peach */}
      <div
        className="animate-orb-2 absolute top-[35%] -right-[5%] w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(249, 115, 22, 0.10) 0%, rgba(249, 115, 22, 0) 70%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Orb 3: Electric Violet */}
      <div
        className="animate-orb-3 absolute top-[65%] left-[5%] w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.12) 0%, rgba(147, 51, 234, 0) 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Orb 4: Subtle Sky / Sapphire Accent */}
      <div
        className="animate-orb-1 absolute -bottom-[10%] right-[20%] w-[520px] h-[520px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, rgba(14, 165, 233, 0) 70%)',
          filter: 'blur(95px)',
        }}
      />
    </div>
  );
}
