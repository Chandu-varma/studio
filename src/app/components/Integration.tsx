"use client";

import {
  Code,
  Tractor,
  Wrench,
  Lightbulb,
  Construction,
  Pipette,
} from "lucide-react";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef } from "react";
import anime from "animejs";

const icons = [
  { icon: Code, color: "text-primary-neon" },
  { icon: Tractor, color: "text-secondary-neon" },
  { icon: Wrench, color: "text-primary-neon" },
  { icon: Lightbulb, color: "text-primary-neon" },
  { icon: Construction, color: "text-secondary-neon" },
  { icon: Pipette, color: "text-primary-neon" },
];

const Integration = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: false });
  const timeline = useRef<anime.AnimeTimelineInstance | null>(null);

  useEffect(() => {
    const title = sectionRef.current?.querySelector(".section-title");
    const content = sectionRef.current?.querySelector(".section-content");
    const icons = sectionRef.current?.querySelectorAll(".orbit-icon");

    timeline.current = anime.timeline({
      autoplay: false,
      easing: "easeOutExpo",
    });

    timeline.current
      .add({
        targets: sectionRef.current,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 800,
      })
      .add({
        targets: title,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 600,
      }, "-=500")
      .add({
        targets: orbRef.current,
        scale: [0, 1],
        opacity: [0, 1],
        duration: 800,
      }, "-=600")
      .add({
        targets: icons,
        scale: [0, 1],
        opacity: [0, 1],
        delay: anime.stagger(150, { from: "center" }),
        duration: 500,
        begin: () => {
            anime({
                targets: icons,
                rotate: 360,
                duration: 40000,
                loop: true,
                easing: 'linear',
            });
        }
      }, "-=500")
       .add({
          targets: content,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
        }, "-=400");
  }, []);

  useEffect(() => {
    if (inView) {
      timeline.current?.play();
    } else {
      timeline.current?.reset();
      anime.set(sectionRef.current, { opacity: 0, scale: 0.8 });
    }
  }, [inView]);

  return (
    <section ref={ref} id="integration" className="section-container">
      <div ref={sectionRef} className="container max-w-6xl mx-auto px-4 z-10 text-center opacity-0">
        <h2 className="section-title text-4xl md:text-5xl font-headline font-bold mb-8 text-gradient">
          The Complete Maker
        </h2>
        <div className="relative flex items-center justify-center h-96 my-12">
            <div ref={orbRef} className="absolute w-48 h-48 bg-primary-neon/10 rounded-full shadow-lg shadow-primary-neon animate-pulse"></div>
            <div className="absolute w-full h-full">
                {icons.map(({ icon: Icon, color }, index) => {
                    const angle = (index / icons.length) * 2 * Math.PI;
                    const radius = 150; // in pixels
                    const x = radius * Math.cos(angle);
                    const y = radius * Math.sin(angle);
                    return (
                        <div
                            key={index}
                            className="orbit-icon absolute top-1/2 left-1/2 p-3 bg-glass-panels rounded-full border border-white/10 shadow-lg"
                            style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
                        >
                            <Icon className={`w-8 h-8 ${color}`} />
                        </div>
                    );
                })}
            </div>
        </div>
        <p className="section-content text-lg text-text-secondary max-w-3xl mx-auto">
          Each craft built my logic, every challenge sharpened my discipline. Coding, repairing, building — it’s all the same creation process.
        </p>
      </div>
    </section>
  );
};

export default Integration;
