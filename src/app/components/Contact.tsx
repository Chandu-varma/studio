"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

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

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  };

  const iconVariants = {
    rest: { scale: 1, color: "hsl(var(--text-primary))", filter: "drop-shadow(0 0 0px hsl(var(--primary-glow)))" },
    hover: { 
      scale: 1.2, 
      color: "hsl(var(--primary-glow))", 
      filter: "drop-shadow(0 0 8px hsl(var(--primary-glow)))",
      transition: { type: "spring", stiffness: 300 } 
    },
  };

  return (
    <motion.section
      id="contact"
      className="w-full py-24 md:py-32 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.5 }}
    >
      <div className="absolute inset-0 z-0 opacity-20">
         {/* Starry background placeholder */}
      </div>
      <div className="container max-w-6xl mx-auto px-4 z-10">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-12 text-gradient">Get In Touch</h2>
        <Card className="bg-glass-panel border-cyan-500/20 shadow-lg shadow-cyan-500/10">
          <div className="grid md:grid-cols-5">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="md:col-span-2 bg-white/5 p-8 rounded-t-lg md:rounded-tr-none md:rounded-l-lg"
            >
              <h3 className="text-2xl font-headline font-semibold mb-2 text-primary-glow">Contact Information</h3>
              <p className="text-text-secondary mb-6">
                Have a project in mind or just want to say hi? Feel free to reach out.
              </p>
              <div className="space-y-4 mb-8">
                <a href="mailto:swamy.chandu.atti@example.com" className="flex items-center gap-3 group">
                  <Mail className="w-5 h-5 text-accent" />
                  <span className="group-hover:underline text-text-primary group-hover:text-primary-glow">swamy.chandu.atti@example.com</span>
                </a>
              </div>
              <div className="flex items-center gap-4">
                <motion.a whileHover="hover" whileTap="hover" variants={iconVariants} href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={24} />
                </motion.a>
                 <motion.a whileHover="hover" whileTap="hover" variants={iconVariants} href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={24} />
                </motion.a>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="md:col-span-3 p-8"
            >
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
            </motion.div>
          </div>
        </Card>
      </div>
    </motion.section>
  );
};

export default Contact;
