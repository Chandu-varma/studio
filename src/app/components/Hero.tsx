"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import anime from "animejs";

import { Button } from "@/components/ui/button";
import AnimatedText from "./AnimatedText";

const FloatingBit = () => {
  const [style, setStyle] = useState({});

  useEffect(() => {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = 5 + Math.random() * 10;
    const delay = Math.random() * 5;
    const size = 1 + Math.random() * 2;

    setStyle({
      left: `${x}vw`,
      top: `${y}vh`,
      width: `${size}px`,
      height: `${size}px`,
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
    });
  }, []);

  return <div className="absolute rounded-full bg-primary-glow/50 animate-float" style={style}></div>;
};

const Hero = () => {
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const underline = nameRef.current?.querySelector('.underline-anim');
    if (underline) {
      anime({
        targets: underline,
        width: ["0%", "100%"],
        easing: "easeInOutQuad",
        duration: 1200,
        delay: 2000, // Delay until after typewriter
      });
    }
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <FloatingBit key={i} />
        ))}
      </div>
      <div className="container max-w-6xl mx-auto px-4 z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.2 }}
            className="mb-8"
          >
            <div ref={nameRef} className="relative inline-block">
              <AnimatedText 
                text="Swamy Chandu Atti"
                as="h1"
                animation="typewriter"
                stagger={100}
                className="text-5xl md:text-7xl font-headline font-extrabold text-primary-glow"
              />
              <div className="underline-anim absolute bottom-0 left-0 h-1 bg-accent" />
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1 }}
              className="text-lg text-text-secondary mt-6"
            >
              Crafting logic, shaping reality.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5, duration: 1 }}
              className="text-lg text-gradient font-medium mt-2"
            >
              Developer. Maker. Problem Solver.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild size="lg" className="shadow-glow">
              <a href="#projects">
                View My Work <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Contact Me</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
