"use client";

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface HeroProduct3DProps {
  src: string;
  alt: string;
}

/**
 * Lightweight CSS 3D mouse-follow parallax for the hero product composition.
 * Disabled automatically on touch/mobile devices and when prefers-reduced-motion is set.
 */
export default function HeroProduct3D({ src, alt }: HeroProduct3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)');

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return;

    const stage = stageRef.current;
    const hero = stage?.closest('.mop-hero') as HTMLElement | null;
    if (!hero) return;

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
        const clamp = (v: number) => Math.max(-1, Math.min(1, v));
        const cx = clamp(nx);
        const cy = clamp(ny);

        const rotateY = (cx * 3).toFixed(2);
        const rotateX = (-cy * 3).toFixed(2);
        const tx = (cx * 6).toFixed(2);
        const ty = (cy * 6).toFixed(2);

        setTransform(
          `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${tx}px, ${ty}px, 0px)`,
        );
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)');
    };

    hero.addEventListener('mousemove', handleMove, { passive: true });
    hero.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      hero.removeEventListener('mousemove', handleMove);
      hero.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div className="mop-hero__product-stage" ref={stageRef}>
      <div className="mop-hero__glow-emerald" aria-hidden="true" />
      <div className="mop-hero__glow-gold" aria-hidden="true" />
      <div className="mop-hero__product-3d" style={{ transform }}>
        <Image
          src={src}
          alt={alt}
          width={924}
          height={637}
          priority
          sizes="(max-width: 899px) 96vw, 780px"
          className="mop-hero__product-img"
        />
      </div>
      <div className="mop-hero__product-shadow" aria-hidden="true" />
    </div>
  );
}
