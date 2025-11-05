"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Mail, Phone, Code, Database, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import anime from "animejs";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const techIcons = [
  { icon: Code, label: "Java" },
  { icon: Database, label: "Spring Boot" },
  { icon: Smartphone, label: "Flutter" },
];

const About = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleIconHover = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    anime({
      targets: e.currentTarget.querySelector('svg'),
      rotate: [0, 15, -15, 0],
      scale: [1, 1.2, 1],
      duration: 500,
      easing: 'easeInOutSine'
    });
  };

  return (
    <motion.section
      id="about"
      className="w-full py-24 md:py-32"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container max-w-6xl mx-auto px-4">
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-headline font-bold text-center mb-12 text-gradient">
          About Me
        </motion.h2>
        <motion.div variants={itemVariants}>
          <Card className="bg-glass-panel border-cyan-500/20 shadow-lg shadow-cyan-500/10">
            <div className="grid md:grid-cols-3">
              <div className="md:col-span-2 p-8 md:p-10">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl font-headline font-semibold text-primary-glow">A Developer Who Builds in Bits and Atoms</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4 text-text-primary">
                  <p>
                    I'm a passionate software developer with a knack for turning complex problems into elegant, user-friendly solutions. My journey in tech is driven by a curiosity that extends beyond the screen—I thrive on understanding how things work, whether it's a distributed system or a two-stroke engine.
                  </p>
                  <p>
                    This dual passion for the digital and the physical worlds gives me a unique perspective on problem-solving. I build robust backends with Java and Spring Boot, create delightful mobile experiences with Flutter, and, in my spare time, you can find me with soil on my hands or grease on my knuckles. I believe that the principles of good design, efficiency, and craftsmanship apply everywhere.
                  </p>
                  <div className="flex gap-6 pt-4">
                    {techIcons.map(({ icon: Icon, label }) => (
                       <div key={label} onMouseEnter={handleIconHover} className="flex flex-col items-center gap-2 text-primary-glow tech-icon cursor-pointer">
                          <Icon className="w-8 h-8 transition-colors duration-300 group-hover:text-accent"/>
                          <span className="text-xs font-medium">{label}</span>
                       </div>
                    ))}
                  </div>
                </CardContent>
              </div>
              <div className="bg-white/5 p-8 md:p-10 border-t border-cyan-500/20 md:border-t-0 md:border-l">
                <h3 className="text-xl font-headline font-semibold mb-6 text-primary-glow">Quick Facts</h3>
                <ul className="space-y-4 text-sm text-text-primary">
                  <li className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-accent" />
                    <span>Software Engineer</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <GraduationCap className="w-5 h-5 text-accent" />
                    <span>M.S. in Computer Science</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-accent" />
                    <a href="mailto:chandu@example.com" className="hover:underline hover:text-primary-glow">chandu@example.com</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-accent" />
                    <a href="tel:+1234567890" className="hover:underline hover:text-primary-glow">+1 (234) 567-890</a>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
