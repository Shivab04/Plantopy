import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useCallback } from 'react';

interface JungleLeafProps {
  src: string;
  className?: string;
  size?: number;
  position: { x: string; y: string };
  rotation?: number;
  followMouse?: boolean;
  zIndex?: number;
}

export function JungleLeaf({
  src,
  className = '',
  size = 200,
  position,
  rotation = 0,
  followMouse = false,
  zIndex = 10,
}: JungleLeafProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rafId = useRef<number>(0);
  const pendingMouse = useRef({ x: 0, y: 0 });

  const springConfig = { damping: 50, stiffness: 80 };
  const leafX = useSpring(mouseX, springConfig);
  const leafY = useSpring(mouseY, springConfig);

  const applyMousePosition = useCallback(() => {
    mouseX.set(pendingMouse.current.x);
    mouseY.set(pendingMouse.current.y);
    rafId.current = 0;
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (!followMouse) return;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      pendingMouse.current.x = (e.clientX - centerX) * 0.015;
      pendingMouse.current.y = (e.clientY - centerY) * 0.015;

      if (!rafId.current) {
        rafId.current = requestAnimationFrame(applyMousePosition);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [followMouse, applyMousePosition]);

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        zIndex,
        x: followMouse ? leafX : 0,
        y: followMouse ? leafY : 0,
        willChange: followMouse ? 'transform' : 'auto',
      }}
      initial={{ opacity: 0, scale: 0.8, rotate: rotation - 5 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: rotation,
      }}
      transition={{
        duration: 1.2,
        ease: [0.34, 1.56, 0.64, 1],
      }}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain leaf-shadow"
      />
    </motion.div>
  );
}
