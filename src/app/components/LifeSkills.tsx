"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import anime from "animejs";

import {
  BikeIcon,
  ElectricalIcon,
  FarmIcon,
  PlumbingIcon,
  WoodIcon,
} from "@/app/components/icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const skills = [
  {
    icon: FarmIcon,
    title: "Farming",
    description: "Cultivating sustainable, organic produce from seed to harvest.",
    story: {
      title: "My Journey in Organic Farming",
      content: "From preparing the soil to harvesting crops, I've learned the patience and precision required to grow food sustainably. This experience has taught me about ecosystems, life cycles, and the satisfaction of eating something you've grown yourself.",
      tools: ["Tiller", "Hoe", "Drip Irrigation System"],
    },
    glowColor: "shadow-secondary-glow/20"
  },
  {
    icon: BikeIcon,
    title: "Mechanical",
    description: "Diagnosing and repairing engines, from motorcycles to farm equipment.",
    story: {
      title: "Fixing a Motorcycle Clutch",
      content: "I once disassembled and replaced a worn-out clutch assembly on my motorcycle. It involved careful diagnosis, sourcing the right parts, and precise reassembly. The bike has run perfectly ever since.",
      tools: ["Wrench Set", "Socket Set", "Torque Wrench"],
    },
    glowColor: "shadow-accent/20"
  },
  {
    icon: ElectricalIcon,
    title: "Electrical",
    description: "Wiring residential circuits and troubleshooting electrical systems.",
    story: {
      title: "Wiring My Workshop",
      content: "I designed and installed the complete electrical system for my home workshop, including outlets, lighting circuits, and a dedicated 240V line for heavy machinery. Safety and code compliance were top priorities.",
      tools: ["Multimeter", "Wire Strippers", "Conduit Bender"],
    },
    glowColor: "shadow-primary-glow/20"
  },
  {
    icon: WoodIcon,
    title: "Woodwork",
    description: "Crafting custom furniture and structures with precision and care.",
    story: {
      title: "Building a Bookshelf",
      content: "Using reclaimed oak, I designed and built a floor-to-ceiling bookshelf. The project required precise cuts, joinery techniques like mortise and tenon, and a durable finish. It's now the centerpiece of my living room.",
      tools: ["Table Saw", "Router", "Chisels"],
    },
     glowColor: "shadow-amber-500/20"
  },
  {
    icon: PlumbingIcon,
    title: "Plumbing",
    description: "Installing fixtures and maintaining residential plumbing systems.",
    story: {
      title: "Installing a New Sink",
      content: "I replaced an old kitchen sink, which involved cutting the countertop, setting the new basin, connecting the water supply lines, and installing the drain assembly. No leaks!",
      tools: ["Pipe Wrench", "Tubing Cutter", "PEX Crimp Tool"],
    },
    glowColor: "shadow-blue-500/20"
  },
];

const LifeSkillCard = ({ skill, index }: { skill: (typeof skills)[0], index: number }) => {
  const iconRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleMouseEnter = () => {
    if (iconRef.current && !prefersReducedMotion) {
      anime({
        targets: iconRef.current,
        translateY: [0, -10, 0],
        scale: [1, 1.1, 1],
        duration: 600,
        easing: 'easeInOutSine'
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 100 }}
          viewport={{ once: true }}
          whileHover={{ y: -5, boxShadow: `0px 0px 30px ${skill.glowColor.replace('shadow-','').replace('/20','')}` }}
          className="w-full h-full"
        >
          <Card 
            className={`h-full w-full cursor-pointer group transition-all duration-300 bg-glass-panel border border-cyan-500/10 hover:border-cyan-500/40 shadow-lg ${skill.glowColor}`}
            onMouseEnter={handleMouseEnter}
          >
            <CardHeader className="items-center text-center">
              <div ref={iconRef} className="h-20 w-20 text-primary-glow mb-4">
                <skill.icon />
              </div>
              <CardTitle className="font-headline text-primary-glow">{skill.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-text-secondary">{skill.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      </DialogTrigger>
      <DialogContent className="bg-background border-cyan-500/30 text-text-primary">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary-glow">{skill.story.title}</DialogTitle>
          <DialogDescription className="pt-4 text-text-secondary">{skill.story.content}</DialogDescription>
        </DialogHeader>
        <div>
          <h4 className="font-semibold mt-4 mb-2 text-primary-glow">Tools Used:</h4>
          <ul className="list-disc list-inside text-sm text-text-secondary">
            {skill.story.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Section = ({ id, title, subtitle, children, className, glow }: { id: string, title: string, subtitle: string, children: React.ReactNode, className?: string, glow: string }) => (
  <section id={id} className={`w-full py-24 md:py-32 relative overflow-hidden ${className}`}>
    <div className={`absolute inset-0 z-0 opacity-10 ${glow}`} />
    <div className="container max-w-6xl mx-auto px-4 z-10">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-headline font-bold text-center mb-4 text-gradient"
      >
        {title}
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-lg text-text-secondary text-center max-w-3xl mx-auto mb-12"
      >
        {subtitle}
      </motion.p>
      {children}
    </div>
  </section>
);


const LifeSkills = () => {
  const sections = [
    { id: 'life-skills', title: 'Farming: The Grounded Engineer', subtitle: 'We plant, nurture, and harvest. That’s real debugging. 🌾', glow: 'bg-secondary-glow-gradient' },
    { id: 'mechanical', title: 'Mechanical Mindset', subtitle: 'Precision. Pressure. Motion. The same mechanics apply in code.', glow: 'bg-accent-gradient' },
    { id: 'electrical', title: 'Electrical Flow', subtitle: 'Current, logic, and control — whether in wires or in systems.', glow: 'bg-primary-glow-gradient' },
    { id: 'woodwork', title: 'Woodcraft: The Artisan’s Patience', subtitle: 'When logic meets patience, craft becomes art.', glow: 'bg-amber-gradient' },
    { id: 'plumbing', title: 'Plumbing: Flow Control', subtitle: 'Every blockage has a fix — with pressure, logic, and patience.', glow: 'bg-blue-gradient' },
  ];

  return (
    <>
      {sections.map((section, index) => (
        <Section key={section.id} id={section.id} title={section.title} subtitle={section.subtitle} glow={section.glow}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            <LifeSkillCard skill={skills[index]} index={index} />
          </div>
        </Section>
      ))}
      <section id="integration" className="w-full py-24 md:py-32 relative overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4 z-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-headline font-bold text-center mb-12 text-gradient"
          >
            The Complete Maker
          </motion.h2>
          <p className="text-lg text-text-secondary mb-4">Code. Create. Repair. Build.</p>
          <p className="text-lg text-text-secondary">Every skill — one mindset.</p>
        </div>
      </section>
    </>
  );
};

export default LifeSkills;
