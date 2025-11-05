"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useRef } from "react";
import anime from "animejs";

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
      staggerChildren: 0.4,
    },
  },
};

const ProjectCard = ({ exp, index }: { exp: (typeof experiences)[0], index: number }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const cardNode = cardRef.current;
    if (!cardNode) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anime.timeline({
            easing: 'easeOutExpo',
          })
          .add({
            targets: entry.target.querySelector('.project-card-content'),
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 800
          })
          .add({
            targets: entry.target.querySelector('.project-image'),
            opacity: [0, 1],
            scale: [0.9, 1],
            duration: 1000
          }, '-=600');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(cardNode);

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="md:grid md:grid-cols-2 md:gap-12 items-center relative"
    >
      <motion.div
        className={`md:col-start-${index % 2 === 0 ? 1 : 2} md:row-start-1 project-card-content opacity-0`}
        whileHover={{ 
          y: -8, 
          boxShadow: '0 10px 30px -5px rgba(0, 255, 255, 0.2)' 
        }}
        transition={{ type: "spring", stiffness: 250 }}
      >
        <Card className="shadow-lg bg-glass-panel border border-cyan-500/20 hover:border-cyan-500/50 transition-colors duration-300">
          <CardHeader>
            <CardDescription className="flex items-center gap-2 text-sm text-text-secondary">
              <Calendar className="w-4 h-4" /> {exp.date}
            </CardDescription>
            <CardTitle className="font-headline text-2xl text-primary-glow">{exp.title}</CardTitle>
            <p className="text-text-primary font-semibold">{exp.company}</p>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-text-secondary">{exp.description}</p>
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map(tech => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
      
      <div className={`md:col-start-${index % 2 === 0 ? 2 : 1} md:row-start-1 mt-6 md:mt-0 project-image opacity-0`}>
        <div className="aspect-video bg-white/5 rounded-lg overflow-hidden shadow-lg shadow-cyan-500/10">
          {exp.image && (
            <Image
              src={exp.image.imageUrl}
              alt={exp.image.description}
              width={800}
              height={600}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              data-ai-hint={exp.image.imageHint}
            />
          )}
        </div>
      </div>

      <div className="absolute left-1/2 top-0 h-full w-0.5 bg-cyan-500/20 -translate-x-1/2 hidden md:block" />
      <div className="absolute left-1/2 top-1/2 h-4 w-4 bg-primary-glow rounded-full -translate-x-1/2 -translate-y-1/2 border-4 border-background hidden md:block" />
    </motion.div>
  );
};


const Experience = () => {
  return (
    <section id="projects" className="w-full py-24 md:py-32">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-headline font-bold text-center mb-20 text-gradient"
        >
          Logical Craftsmanship
        </motion.h2>
        <motion.div 
          className="relative space-y-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {experiences.map((exp, index) => (
            <ProjectCard key={exp.title} exp={exp} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
