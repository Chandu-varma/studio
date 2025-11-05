"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Wand2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

import { suggestSkillsFromHistory } from "@/ai/flows/suggest-skills-from-history";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  professionalHistory: z.string().min(50, {
    message: "Please enter at least 50 characters of your professional history.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function SkillAssistant() {
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      professionalHistory: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setSuggestedSkills([]);
    try {
      const result = await suggestSkillsFromHistory(values);
      setSuggestedSkills(result.suggestedSkills);
    } catch (e) {
      setError("Failed to suggest skills. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
    >
      <Card className="mt-16 bg-glass-panel border-cyan-500/20 border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary-glow">
            <Wand2 />
            AI Skill Assistant
          </CardTitle>
          <CardDescription className="text-text-secondary">
            Paste your professional history or job description below, and let our AI suggest relevant skills.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="professionalHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-text-secondary">Your Professional History</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Developed and maintained backend services using Java and Spring Boot...'"
                        className="resize-y min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Suggest Skills"
                )}
              </Button>
            </form>
          </Form>

          {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

          {suggestedSkills.length > 0 && (
            <div className="mt-6">
              <h4 className="font-semibold mb-3 text-primary-glow">Suggested Skills:</h4>
              <div className="flex flex-wrap gap-2">
                {suggestedSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Badge variant="default" className="bg-accent hover:bg-accent/80 text-background">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
