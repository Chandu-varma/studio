"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    title: "Hospital Management System",
    company: "University Project",
    date: "2022 - 2023",
    description: "A comprehensive management system for hospitals to manage patient records, appointments, and billing. Built with a focus on scalability and security.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "REST APIs"],
    image: PlaceHolderImages.find(p => p.id === "project-1"),
  },
  {
    title: "Cross-Platform Mobile App",
    company: "Freelance Client",
    date: "2021 - 2022",
    description: "Developed a social networking app for a niche community, enabling users to connect and share content seamlessly across iOS and Android devices.",
    technologies: ["Flutter", "Dart", "Firebase", "Bloc"],
    image: PlaceHolderImages.find(p => p.id === "project-3"),
  },
  {
    title: "Backend Microservices",
    company: "Tech Corp",
    date: "2020 - 2021",
    description: "Contributed to a large-scale e-commerce platform by developing and maintaining several key microservices responsible for order processing and inventory management.",
    technologies: ["Java", "Spring Boot", "Kafka", "Docker", "Kubernetes"],
    image: PlaceHolderImages.find(p => p.id === "project-2"),
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const itemVariantsRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const Experience = () => {
  return (
    <section id="projects" className="w-full py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-16">
          Projects & Experience
        </h2>
        <motion.div 
          className="relative space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              className="md:grid md:grid-cols-2 md:gap-8 items-center relative"
              variants={index % 2 === 0 ? itemVariants : itemVariantsRight}
            >
              <motion.div
                className={`md:col-start-${index % 2 === 0 ? 1 : 2} md:row-start-1`}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <CardDescription className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4" /> {exp.date}
                    </CardDescription>
                    <CardTitle className="font-headline text-2xl">{exp.title}</CardTitle>
                    <p className="text-muted-foreground font-semibold">{exp.company}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map(tech => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              
              <div className={`md:col-start-${index % 2 === 0 ? 2 : 1} md:row-start-1 mt-4 md:mt-0`}>
                <div className="aspect-video bg-muted rounded-lg overflow-hidden shadow-md">
                {exp.image && (
                  <Image
                    src={exp.image.imageUrl}
                    alt={exp.image.description}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                    data-ai-hint={exp.image.imageHint}
                  />
                )}
                </div>
              </div>

              <div className="absolute left-1/2 top-1/2 h-4 w-4 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 border-4 border-background hidden md:block" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
