"use client";

import anime from "animejs";
import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { BrainCircuit, Code, Database, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skills = {
  "Backend Development": {
    icon: Code,
    items: ["Java", "Spring Boot", "Python", "Node.js", "REST APIs", "Microservices"],
  },
  "Frontend & Mobile": {
    icon: Smartphone,
    items: ["Flutter", "Dart", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  "Databases & Storage": {
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"],
  },
  "DevOps & Cloud": {
    icon: BrainCircuit,
    items: ["Docker", "Kubernetes", "Git", "CI/CD", "AWS", "Google Cloud"],
  },
};

const TechSkills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: false });
  const timeline = useRef<anime.AnimeTimelineInstance | null>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.skill-card');
    if (cards) {
      timeline.current = anime.timeline({
        autoplay: false,
        easing: 'easeOutExpo',
      });
      timeline.current
        .add({
          targets: sectionRef.current?.querySelector('h2'),
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
        })
        .add({
          targets: cards,
          opacity: [0, 1],
          translateY: [50, 0],
          scale: [0.9, 1],
          delay: anime.stagger(100),
        }, '-=400');
    }
  }, []);

  useEffect(() => {
    if (inView) {
      timeline.current?.play();
    } else {
      timeline.current?.reset();
    }
  }, [inView]);

  return (
    <section ref={ref} id="developer" className="section-container">
      <div ref={sectionRef} className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-16 text-gradient opacity-0">
          The Developer's Forge
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, { icon: Icon, items }]) => (
            <div
              key={category}
              className="skill-card opacity-0"
              onMouseEnter={(e) => anime({ targets: e.currentTarget, scale: 1.05, duration: 300 })}
              onMouseLeave={(e) => anime({ targets: e.currentTarget, scale: 1, duration: 300 })}
            >
              <Card className="h-full bg-glass-panels border border-primary-neon/20 hover:border-primary-neon/50 transition-colors duration-300 shadow-lg shadow-primary-neon/10 hover:shadow-primary-neon">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-primary-neon" />
                    <CardTitle className="font-headline text-xl text-primary-neon">{category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Badge key={item} variant="secondary">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSkills;
