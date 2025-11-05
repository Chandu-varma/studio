"use client";

import anime from "animejs";
import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

const FloatingBit = ({ delay, duration }: { delay: number; duration: number }) => {
  const bitRef = useRef(null);

  useEffect(() => {
    const anim = anime({
      targets: bitRef.current,
      translateY: [anime.random(100, 50) + 'vh', '-10vh'],
      translateX: [anime.random(0, 100) + 'vw', anime.random(0, 100) + 'vw'],
      opacity: [0, 1, 0],
      scale: [0.1, anime.random(0.5, 1.2), 0.1],
      duration: duration,
      delay: delay,
      loop: true,
      easing: 'linear',
    });
    return () => anim.pause();
  }, [delay, duration]);

  return <div ref={bitRef} className="absolute top-0 left-0 rounded-full bg-primary-neon" style={{ width: '3px', height: '3px' }} />;
};

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ threshold: 0.5 });
  const timeline = useRef<anime.AnimeTimelineInstance | null>(null);

  useEffect(() => {
    const chars = sectionRef.current?.querySelectorAll('.reveal-char');
    if (chars) {
      timeline.current = anime.timeline({
        autoplay: false,
        easing: 'easeOutExpo',
      });
      timeline.current
        .add({
          targets: sectionRef.current,
          opacity: [0, 1],
          scale: [0.8, 1],
          duration: 800,
        })
        .add({
          targets: chars,
          opacity: [0, 1],
          translateY: [20, 0],
          delay: anime.stagger(50),
        }, '-=300')
        .add({
          targets: '.tagline-char',
          opacity: [0, 1],
          translateY: [20, 0],
          delay: anime.stagger(30),
        }, '-=500')
        .add({
          targets: '.sub-tagline-char',
          opacity: [0, 1],
          translateY: [20, 0],
          delay: anime.stagger(30),
        }, '-=400');
    }
  }, []);

  useEffect(() => {
    if (inView) {
      timeline.current?.play();
    } else {
      timeline.current?.reset();
      anime.set(sectionRef.current, { opacity: 0, scale: 0.8 });
    }
  }, [inView]);

  const splitText = (text: string, className: string) =>
    text.split('').map((char, i) => (
      <span key={i} className={`inline-block opacity-0 ${className}`}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <section ref={ref} className="section-container" id="developer">
      <div className="absolute inset-0 z-0 opacity-20">
        {Array.from({ length: 50 }).map((_, i) => (
          <FloatingBit key={i} delay={i * 200} duration={anime.random(5000, 15000)} />
        ))}
      </div>
      <div ref={sectionRef} className="container max-w-6xl mx-auto px-4 z-10 text-center opacity-0">
        <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-primary-neon drop-shadow-glow">
          {splitText("Swamy Chandu Atti", "reveal-char")}
        </h1>
        <p className="text-lg text-text-secondary mt-6">
          {splitText("Crafting logic, shaping reality.", "tagline-char")}
        </p>
        <p className="text-lg text-gradient font-medium mt-2">
          {splitText("Developer. Maker. Problem Solver.", "sub-tagline-char")}
        </p>
      </div>
    </section>
  );
};

export default Hero;
