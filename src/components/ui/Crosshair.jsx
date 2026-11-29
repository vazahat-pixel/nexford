import React from 'react';
import { cn } from '@/lib/utils';

export function Crosshair({ position = 'top-left', className }) {
  const positionClasses = {
    'top-left': '-top-1.5 -left-1.5',
    'top-right': '-top-1.5 -right-1.5',
    'bottom-left': '-bottom-1.5 -left-1.5',
    'bottom-right': '-bottom-1.5 -right-1.5',
  };

  return (
    <span
      className={cn(
        'crosshair',
        positionClasses[position],
        className,
      )}
      aria-hidden="true"
    />
  );
}

export function CrosshairGroup() {
  return (
    <>
      <Crosshair position="top-left" />
      <Crosshair position="top-right" />
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />
    </>
  );
}

