import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const CursorFollower: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    const dot = dotRef.current;
    if (!dot) return;

    let pointerX = 0;
    let pointerY = 0;
    let dotX = 0;
    let dotY = 0;
    let hasPosition = false;
    let frame = 0;

    const animate = () => {
      dotX += (pointerX - dotX) * 0.15;
      dotY += (pointerY - dotY) * 0.15;

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;

      if (Math.hypot(pointerX - dotX, pointerY - dotY) > 0.3) {
        frame = requestAnimationFrame(animate);
      } else {
        dotX = pointerX;
        dotY = pointerY;
        dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
        frame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!hasPosition) {
        dotX = pointerX;
        dotY = pointerY;
        hasPosition = true;
      }

      dot.classList.add('is-visible');

      if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    };

    const handlePointerLeave = () => {
      dot.classList.remove('is-visible');

      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);

      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return createPortal(
    <div
      ref={dotRef}
      className="cursor-chase-dot"
      aria-hidden="true"
    />,
    document.body
  );
};

export default CursorFollower;