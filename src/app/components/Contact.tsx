"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Linkedin, Github, Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef } from "react";
import anime from "animejs";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: false });

  useEffect(() => {
    const timeline = anime.timeline({
      autoplay: false,
      easing: 'easeOutExpo',
    });

    timeline.add({
      targets: sectionRef.current,
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 1000,
    }).add({
        targets: '.contact-icon',
        opacity: [0, 1],
        scale: [0.5, 1],
        delay: anime.stagger(150)
    }, '-=500');

    if (inView) {
      timeline.play();
    } else {
      timeline.reset();
      anime.set(sectionRef.current, { opacity: 0, scale: 0.8 });
    }
  }, [inView]);


  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  };

  const handleIconHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    anime({
      targets: e.currentTarget,
      scale: [1, 1.2],
      duration: 300,
      easing: 'easeOutElastic'
    });
  };

  const handleIconLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
     anime({
      targets: e.currentTarget,
      scale: [1.2, 1],
      duration: 500,
      easing: 'easeOutElastic'
    });
  };

  return (
    <section ref={ref} id="contact" className="section-container">
       <div className="absolute inset-0 z-0">
        {Array.from({ length: 100 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white/50" style={{
            width: `${Math.random() * 2}px`,
            height: `${Math.random() * 2}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `twinkle ${2 + Math.random() * 4}s linear ${Math.random() * 5}s infinite`,
          }}/>
        ))}
        <style jsx>{`
            @keyframes twinkle {
                0%, 100% { opacity: 0; }
                50% { opacity: 1; }
            }
        `}</style>
      </div>

      <div ref={sectionRef} className="container max-w-6xl mx-auto px-4 z-10 opacity-0">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-12 text-gradient">Get In Touch</h2>
        <Card className="bg-glass-panels border-primary-neon/20 shadow-lg shadow-primary-neon/10">
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-2 bg-white/5 p-8 rounded-t-lg md:rounded-tr-none md:rounded-l-lg">
              <h3 className="text-2xl font-headline font-semibold mb-2 text-primary-neon">Contact Information</h3>
              <p className="text-text-secondary mb-6">
                Have a project in mind or just want to say hi? Feel free to reach out.
              </p>
              <div className="space-y-4 mb-8">
                <a href="mailto:swamy.chandu.atti@example.com" className="flex items-center gap-3 group">
                  <Mail className="w-5 h-5 text-accent" />
                  <span className="group-hover:underline text-text-primary group-hover:text-primary-neon">swamy.chandu.atti@example.com</span>
                </a>
              </div>
              <div className="flex items-center gap-4">
                <a onMouseEnter={handleIconHover} onMouseLeave={handleIconLeave} href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="contact-icon text-text-primary hover:text-primary-neon hover:drop-shadow-glow transition-all">
                  <Linkedin size={24} />
                </a>
                 <a onMouseEnter={handleIconHover} onMouseLeave={handleIconLeave} href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="contact-icon text-text-primary hover:text-primary-neon hover:drop-shadow-glow transition-all">
                  <Github size={24} />
                </a>
              </div>
            </div>
            <div className="md:col-span-3 p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-text-secondary">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-text-secondary">Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-text-secondary">Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Your message..." rows={5} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full md:w-auto" disabled={form.formState.isSubmitting}>
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
