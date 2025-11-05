"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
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
    animation: (targets: any) => ({
      targets: targets.querySelectorAll('.plant-leaf'),
      scale: [0, 1],
      duration: 800,
      easing: 'easeInOutQuad',
      delay: anime.stagger(100)
    })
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
    animation: (targets: any) => ({
      targets: targets.querySelectorAll('.gear'),
      rotate: '+=360',
      duration: 2000,
      easing: 'linear',
      loop: true,
    })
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
     animation: (targets: any) => ({
      targets: targets.querySelectorAll('.lightbulb-glow'),
      opacity: [0, 1, 0],
      duration: 1500,
      easing: 'easeInOutQuad',
      loop: true
    })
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
    animation: (targets: any) => ({
      targets: targets.querySelectorAll('.saw-blade'),
      translateX: ['-5%', '5%'],
      direction: 'alternate',
      duration: 400,
      easing: 'easeInOutSine',
      loop: true
    })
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
    animation: (targets: any) => ({
      targets: targets.querySelectorAll('.water-drop'),
      translateY: ['0%', '100%'],
      opacity: [1, 0],
      duration: 1200,
      easing: 'easeInCubic',
      loop: true
    })
  },
];

const LifeSkillCard = ({ skill }: { skill: (typeof skills)[0] }) => {
  const iconRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleMouseEnter = () => {
    if (iconRef.current && skill.animation && !prefersReducedMotion) {
      anime.remove(iconRef.current.querySelectorAll('*')); // Stop previous animations
      anime(skill.animation(iconRef.current));
    }
  };

  const handleMouseLeave = () => {
    if (iconRef.current && !prefersReducedMotion) {
      anime.remove(iconRef.current.querySelectorAll('*'));
      anime.set(iconRef.current.querySelectorAll('*'), {
        rotate: 0,
        scale: 1,
        opacity: 1,
        translateX: 0,
        translateY: 0
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="w-full h-full"
        >
          <Card 
            className="h-full w-full cursor-pointer group transition-all duration-300 hover:shadow-xl hover:border-accent"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <CardHeader className="items-center text-center">
              <div ref={iconRef} className="h-20 w-20 text-accent mb-4 transition-transform duration-300 group-hover:scale-110">
                <skill.icon />
              </div>
              <CardTitle className="font-headline">{skill.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{skill.story.title}</DialogTitle>
          <DialogDescription className="pt-4">{skill.story.content}</DialogDescription>
        </DialogHeader>
        <div>
          <h4 className="font-semibold mt-4 mb-2">Tools Used:</h4>
          <ul className="list-disc list-inside text-sm text-muted-foreground">
            {skill.story.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const LifeSkills = () => {
  return (
    <section id="life-skills" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-4">
          Beyond the Keyboard
        </h2>
        <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
          Why I'm different: I'm a problem solver who prototypes in both software and the physical world.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {skills.map((skill) => (
            <LifeSkillCard key={skill.title} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifeSkills;
