"use client";
import {
  BikeIcon,
  ElectricalIcon,
  FarmIcon,
  PlumbingIcon,
  WoodIcon,
} from "@/app/components/icons";
import anime from "animejs";
import {
  Tractor,
  Shovel,
  Sun,
  Droplets,
  Wrench,
  Bike,
  Cog,
  Lightbulb,
  Plug,
  Gauge,
  Construction,
  Hammer,
  Compass,
  Pipette,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

const skills = [
  {
    id: "farming",
    title: "Farming: The Ground Reality",
    icon: FarmIcon,
    visual: () => (
      <div className="absolute inset-0 opacity-20">
        <Sun className="absolute top-10 right-10 text-secondary-neon w-16 h-16 animate-pulse" />
        <Tractor className="absolute bottom-10 left-10 w-24 h-24 text-secondary-neon/50" />
      </div>
    ),
    content:
      "I grew up with soil under my hands. Farming taught me patience, observation, and timing — the same traits I use in debugging and system design.",
    bgColor: "bg-secondary-neon/5",
    glow: "shadow-secondary-neon",
    textColor: "text-secondary-neon",
    icons: [
      { icon: Tractor, name: "Tractor" },
      { icon: Shovel, name: "Shovel" },
      { icon: Sun, name: "Sun" },
      { icon: Droplets, name: "Water" },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical Works: The Hands-on Engineer",
    icon: BikeIcon,
    visual: () => (
      <div className="absolute inset-0 opacity-20 flex items-center justify-center">
        <Cog className="w-48 h-48 text-primary-neon/30 animate-spin-slow" />
        <Cog className="w-24 h-24 absolute text-primary-neon/40 animate-spin-slow-reverse" />
      </div>
    ),
    content:
      "We repaired what broke — from chains to engines. Every system has motion, force, and balance. That’s how I learned to engineer both machines and logic.",
    bgColor: "bg-primary-neon/5",
    glow: "shadow-primary-neon",
    textColor: "text-primary-neon",
    icons: [
      { icon: Wrench, name: "Wrench" },
      { icon: Bike, name: "Motorbike" },
      { icon: Cog, name: "Gears" },
    ],
  },
  {
    id: "electrical",
    title: "Electrical Skills: The Flow of Logic",
    icon: ElectricalIcon,
    visual: () => (
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="circuit"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 40 L 40 40 L 40 0 M 40 40 L 40 80 L 80 40"
              fill="none"
              stroke="hsl(var(--primary-neon))"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>
    ),
    content:
      "Wiring our home taught me how systems depend on flow — from electricity to logic streams in software architecture.",
    bgColor: "bg-primary-neon/5",
    glow: "shadow-primary-neon",
    textColor: "text-primary-neon",
    icons: [
      { icon: Lightbulb, name: "Bulb" },
      { icon: Plug, name: "Plug" },
      { icon: Gauge, name: "Multimeter" },
    ],
  },
  {
    id: "woodcraft",
    title: "Woodcraft: Patience in Form",
    icon: WoodIcon,
    visual: () => (
      <div className="absolute inset-0 opacity-10">
        {/* Sawdust particles */}
      </div>
    ),
    content:
      "Woodworking taught precision — cut once, measure twice — a principle I follow when designing APIs and systems.",
    bgColor: "bg-secondary-neon/5",
    glow: "shadow-secondary-neon",
    textColor: "text-secondary-neon",
    icons: [
      { icon: Construction, name: "Saw" },
      { icon: Hammer, name: "Hammer" },
      { icon: Compass, name: "Compass" },
    ],
  },
  {
    id: "plumbing",
    title: "Plumbing: Flow Control in Action",
    icon: PlumbingIcon,
    visual: () => (
      <div className="absolute inset-0 opacity-10 flex items-center justify-center">
        <Droplets className="w-48 h-48 text-primary-neon/30" />
      </div>
    ),
    content:
      "Fixing water flow taught me pressure control — the art of managing systems under stress, just like real-world services handling load.",
    bgColor: "bg-primary-neon/5",
    glow: "shadow-primary-neon",
    textColor: "text-primary-neon",
    icons: [
      { icon: Pipette, name: "Pipe" },
      { icon: Wrench, name: "Wrench" },
      { icon: Droplets, name: "Water" },
    ],
  },
];

const SkillSection = ({ skill, index }: { skill: (typeof skills)[0], index: number }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: false });

  useEffect(() => {
    const title = sectionRef.current?.querySelector(".section-title");
    const content = sectionRef.current?.querySelector(".section-content");
    const icons = sectionRef.current?.querySelectorAll(".skill-icon");

    const timeline = anime.timeline({
      autoplay: false,
      easing: "easeOutExpo",
    });

    timeline
      .add({
        targets: sectionRef.current,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 800,
      })
      .add(
        {
          targets: title,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
        },
        "-=500"
      )
      .add(
        {
          targets: content,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
        },
        "-=400"
      )
      .add(
        {
          targets: icons,
          opacity: [0, 1],
          scale: [0.5, 1],
          delay: anime.stagger(100),
        },
        "-=400"
      );

    if (inView) {
      timeline.play();
    } else {
      timeline.reset();
      anime.set(sectionRef.current, { opacity: 0, scale: 0.8 });
    }
  }, [inView]);

  const isLeftAligned = index % 2 === 0;

  return (
    <section ref={ref} id={skill.id} className="section-container">
      <div ref={sectionRef} className="container max-w-6xl mx-auto px-4 z-10 opacity-0">
        <div
          className={`grid md:grid-cols-2 gap-12 items-center ${skill.bgColor} p-8 rounded-lg border border-white/10 shadow-lg ${skill.glow}/20`}
        >
          {skill.visual && <div className="absolute inset-0 overflow-hidden rounded-lg">{skill.visual()}</div>}
          <div className={`relative z-10 ${isLeftAligned ? 'md:order-1' : 'md:order-2'}`}>
            <h2 className={`section-title text-3xl md:text-4xl font-headline font-bold mb-6 ${skill.textColor}`}>
              {skill.title}
            </h2>
            <p className="section-content text-lg text-text-secondary mb-8">
              {skill.content}
            </p>
            <div className="flex flex-wrap gap-6">
              {skill.icons.map((item) => (
                <div
                  key={item.name}
                  className="skill-icon flex flex-col items-center gap-2 opacity-0"
                  onMouseEnter={(e) => anime({ targets: e.currentTarget, translateY: -5, scale: 1.1, duration: 300 })}
                  onMouseLeave={(e) => anime({ targets: e.currentTarget, translateY: 0, scale: 1, duration: 300 })}
                >
                  <item.icon className={`w-8 h-8 ${skill.textColor}`} />
                  <span className="text-xs font-medium text-text-secondary">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`relative z-10 flex items-center justify-center ${isLeftAligned ? 'md:order-2' : 'md:order-1'}`}>
            <skill.icon className={`w-48 h-48 ${skill.textColor} drop-shadow-glow`} />
          </div>
        </div>
      </div>
    </section>
  );
};

const LifeSkills = () => {
  return (
    <>
      {skills.map((skill, index) => (
        <SkillSection key={skill.id} skill={skill} index={index} />
      ))}
    </>
  );
};

export default LifeSkills;
