import { useRef, useState } from 'react';
import type { MouseEvent, PropsWithChildren } from 'react';

interface MagnetProps extends PropsWithChildren {
  className?: string;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
}

export default function Magnet({
  children,
  className,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('translate3d(0, 0, 0)');
  const [transition, setTransition] = useState(inactiveTransition);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = event.clientX - centerX;
    const distanceY = event.clientY - centerY;

    const insideActivationArea =
      event.clientX >= rect.left - padding &&
      event.clientX <= rect.right + padding &&
      event.clientY >= rect.top - padding &&
      event.clientY <= rect.bottom + padding;

    if (insideActivationArea) {
      setTransition(activeTransition);
      setTransform(
        `translate3d(${distanceX / strength}px, ${distanceY / strength}px, 0)`,
      );
    }
  };

  const reset = () => {
    setTransition(inactiveTransition);
    setTransform('translate3d(0, 0, 0)');
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ transform, transition, willChange: 'transform' }}
    >
      {children}
    </div>
  );
}
