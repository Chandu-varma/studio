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
          whileHover={{ y: -5, boxShadow: '0px 0px 20px rgba(0,180,216,0.3)' }}
          className="w-full h-full"
        >
          <Card 
            className="h-full w-full cursor-pointer group transition-all duration-300 hover:shadow-glow-accent border-transparent hover:border-accent"
            onMouseEnter={handleMouseEnter}
          >
            <CardHeader className="items-center text-center">
              <div ref={iconRef} className="h-20 w-20 text-primary mb-4">
                <skill.icon />
              </div>
              <CardTitle className="font-headline text-primary">{skill.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary">{skill.story.title}</DialogTitle>
          <DialogDescription className="pt-4">{skill.story.content}</DialogDescription>
        </DialogHeader>
        <div>
          <h4 className="font-semibold mt-4 mb-2 text-primary">Tools Used:</h4>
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
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-headline font-bold text-center mb-4 text-gradient"
        >
          Beyond the Keyboard
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12"
        >
          Why I'm different: I'm a problem solver who prototypes in both software and the physical world.
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {skills.map((skill, index) => (
            <LifeSkillCard key={skill.title} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifeSkills;
