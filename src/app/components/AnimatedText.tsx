"use client";

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/lib/utils';

type AnimatedTextProps = {
  text: string;
  className?: string;
  as?: React.ElementType;
  stagger?: number;
  duration?: number;
  delay?: number;
  animation?: 'fadeInUp' | 'typewriter';
};

const AnimatedText = ({ 
  text, 
  className, 
  as: Tag = 'h1',
  stagger = 30,
  duration = 700,
  delay = 0,
  animation = 'fadeInUp',
}: AnimatedTextProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const textWrapper = rootRef.current;
    if (!textWrapper || prefersReducedMotion) return;

    if (animation === 'typewriter') {
      textWrapper.innerHTML = text.replace(/./g, "<span class='char opacity-0'>$&</span>");
    } else {
      textWrapper.innerHTML = text.replace(/\S/g, "<span class='char inline-block'>$&</span>");
    }
    
    const letters = textWrapper.querySelectorAll('.char');
    if (!letters.length) return;

    const timeline = anime.timeline({ loop: false });

    if (animation === 'typewriter') {
      timeline.add({
        targets: letters,
        opacity: [0, 1],
        easing: 'steps(1)',
        duration: 20, // speed of typing
        delay: anime.stagger(stagger, { start: delay }),
      });
    } else { // fadeInUp
      timeline.add({
        targets: letters,
        translateY: [20, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration,
        delay: anime.stagger(stagger, { start: delay }),
      });
    }

  }, [text, prefersReducedMotion, animation, stagger, duration, delay]);

  return (
    <Tag ref={rootRef} className={cn(className)} aria-label={text}>
      {prefersReducedMotion ? text : ''}
    </Tag>
  );
};

export default AnimatedText;
