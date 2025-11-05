"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import anime from "animejs";

import { HeroIllustration } from "@/app/components/icons";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const nameRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const nameEl = nameRef.current;
    if (nameEl) {
      const underline = document.createElement("div");
      underline.className = "absolute bottom-0 left-0 h-1 bg-accent";
      nameEl.appendChild(underline);

      anime({
        targets: underline,
        width: ["0%", "100%"],
        easing: "easeInOutQuad",
        duration: 1200,
        delay: 800,
      });
    }
  }, []);

  return (
    <section className="relative w-full min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      <div className="container max-w-6xl mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.2 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Hi, I'm Swamy Chandu Atti
              </span>
              <motion.h1
                ref={nameRef}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, type: 'spring', stiffness: 100, delay: 0.4 }}
                className="relative text-4xl md:text-6xl font-headline font-extrabold my-4 leading-tight text-gradient"
              >
                Software & Hands-On Engineer
              </motion.h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                Java Developer • Spring Boot • Flutter • Hands-on maker — farming, mechanical, electrical, woodcraft.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <Button asChild size="lg">
                <a href="#projects">
                  View Projects <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">Contact Me</a>
              </Button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <motion.div
              animate={{ y: [-8, 8] }}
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
