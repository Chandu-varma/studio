"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import AnimatedText from "@/app/components/AnimatedText";
import { HeroIllustration } from "@/app/components/icons";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative w-full min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-gradient-to-br from-[#ebf8ff] to-[#e6fffa] dark:from-gray-900 dark:to-slate-800">
       <div className="container max-w-6xl mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Hi, I'm Swamy Chandu Atti
            </span>
            <AnimatedText
              text="Software & Hands-On Engineer"
              as="h1"
              className="text-4xl md:text-6xl font-headline font-extrabold my-4 leading-tight"
            />
            <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              Java Developer • Spring Boot • Flutter • Hands-on maker — farming, mechanical, electrical, woodcraft.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href="#projects">
                  View Projects <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <motion.div
              animate={{ y: [-6, 6] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            >
              <HeroIllustration className="w-full h-auto max-w-lg mx-auto" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
