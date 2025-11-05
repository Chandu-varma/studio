"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code, Database, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkillAssistant } from "./SkillAssistant";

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 100 }
  },
};

const TechSkills = () => {
  return (
    <section id="skills" className="w-full py-24 md:py-32 relative">
       <div className="absolute inset-0 z-0 opacity-10 bg-primary-glow-gradient" />
      <div className="container max-w-6xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-headline font-bold text-center mb-16 text-gradient"
        >
          The Code Smith
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {Object.entries(skills).map(([category, { icon: Icon, items }]) => (
            <motion.div
              key={category}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                boxShadow: '0 0 30px rgba(0, 255, 255, 0.2)'
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Card className="h-full bg-glass-panel border border-cyan-500/20 hover:border-cyan-500/50 transition-colors duration-300 shadow-lg shadow-cyan-500/10">
                <CardHeader>
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400}}
                    className="flex items-center gap-3"
                  >
                    <Icon className="w-8 h-8 text-primary-glow" />
                    <CardTitle className="font-headline text-xl text-primary-glow">{category}</CardTitle>
                  </motion.div>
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
            </motion.div>
          ))}
        </motion.div>
        
        <SkillAssistant />

      </div>
    </section>
  );
};

export default TechSkills;
