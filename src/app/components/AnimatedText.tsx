"use client";

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

type AnimatedTextProps = {
  text: string;
  className?: string;
  as?: React.ElementType;
};

const AnimatedText = ({ text, className, as: Tag = 'h1' }: AnimatedTextProps) => {
  const rootRef = useRef<HTMLHeadingElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const textWrapper = rootRef.current;
    if (!textWrapper) return;

    // Wrap every letter in a span
    textWrapper.innerHTML = text.replace(/\S/g, "<span class='char inline-block'>$&</span>");
    
    const letters = textWrapper.querySelectorAll('.char');
    if (!letters.length) return;

    const timeline = anime.timeline({ loop: false });
    timeline.add({
      targets: letters,
      translateY: [20, 0],
      opacity: [0, 1],
      easing: 'easeOutExpo',
      duration: 700,
      delay: anime.stagger(30),
    });

  }, [text, prefersReducedMotion]);

  return (
    <Tag ref={rootRef} className={className} aria-label={text}>
      {/* The text content is set via innerHTML in useEffect for the animation */}
    </Tag>
  );
};

export default AnimatedText;
