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
    <section id="skills" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-headline font-bold text-center mb-12 text-gradient"
        >
          Technical Skills
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {Object.entries(skills).map(([category, { icon: Icon, items }]) => (
            <motion.div
              key={category}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0px 0px 20px rgba(0,180,216,0.3)',
                y: -5
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Card className="h-full shadow-md border-transparent hover:border-accent transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-primary" />
                    <CardTitle className="font-headline text-xl text-primary">{category}</CardTitle>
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
            </motion.div>
          ))}
        </motion.div>
        
        <SkillAssistant />

      </div>
    </section>
  );
};

export default TechSkills;
