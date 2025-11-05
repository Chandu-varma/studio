"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code, Database, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkillAssistant } from "./SkillAssistant";

const skills = {
  "Backend Development": {
    icon: Code,
    color: "text-red-500",
    items: ["Java", "Spring Boot", "Python", "Node.js", "REST APIs", "Microservices"],
  },
  "Frontend & Mobile": {
    icon: Smartphone,
    color: "text-blue-500",
    items: ["Flutter", "Dart", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  "Databases & Storage": {
    icon: Database,
    color: "text-green-500",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"],
  },
  "DevOps & Cloud": {
    icon: BrainCircuit,
    color: "text-yellow-500",
    items: ["Docker", "Kubernetes", "Git", "CI/CD", "AWS", "Google Cloud"],
  },
};

const TechSkills = () => {
  return (
    <section id="skills" className="w-full py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
          Technical Skills
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
        >
          {Object.entries(skills).map(([category, { icon: Icon, items }]) => (
            <motion.div
              key={category}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <Card className="h-full shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className="w-8 h-8 text-accent" />
                    <CardTitle className="font-headline text-xl">{category}</CardTitle>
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
