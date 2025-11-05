"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Mail, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  return (
    <motion.section
      id="about"
      className="w-full py-16 md:py-24 bg-secondary"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
          About Me
        </h2>
        <Card className="overflow-hidden shadow-lg">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-2 p-8 md:p-10">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-2xl font-headline font-semibold">A Developer Who Builds in Bits and Atoms</CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-4 text-muted-foreground">
                <p>
                  I'm a passionate software developer with a knack for turning complex problems into elegant, user-friendly solutions. My journey in tech is driven by a curiosity that extends beyond the screen—I thrive on understanding how things work, whether it's a distributed system or a two-stroke engine.
                </p>
                <p>
                  This dual passion for the digital and the physical worlds gives me a unique perspective on problem-solving. I build robust backends with Java and Spring Boot, create delightful mobile experiences with Flutter, and, in my spare time, you can find me with soil on my hands or grease on my knuckles. I believe that the principles of good design, efficiency, and craftsmanship apply everywhere, from writing clean code to building a solid piece of furniture.
                </p>
              </CardContent>
            </div>
            <div className="bg-muted p-8 md:p-10 border-t md:border-t-0 md:border-l">
              <h3 className="text-xl font-headline font-semibold mb-6">Quick Facts</h3>
              <ul className="space-y-4 text-sm">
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
                  <a href="mailto:chandu@example.com" className="hover:underline">chandu@example.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-accent" />
                  <a href="tel:+1234567890" className="hover:underline">+1 (234) 567-890</a>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
};

export default About;
