import React, { useEffect, useRef, useState } from 'react';

export function CursorFollower() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    let posX = -100;
    let posY = -100;
    let targetX = -100;
    let targetY = -100;
    let frameId;

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const interactive = e.target.closest('[data-cursor]');
      if (interactive) {
        setIsActive(true);
        setLabel(interactive.getAttribute('data-cursor') || 'VIEW');
      } else {
        setIsActive(false);
        setLabel('');
      }
    };

    const render = () => {
      posX += (targetX - posX) * 0.25;
      posY += (targetY - posY) * 0.25;
      if (el) {
        el.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
      }
      frameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="cursor-dot"
      data-active={isActive ? 'true' : 'false'}
      aria-hidden="true"
    >
      <span>{label}</span>
    </div>
  );
}

