'use server';
/**
 * @fileOverview An AI agent that suggests relevant skills based on a user's professional history.
 *
 * - suggestSkillsFromHistory - A function that suggests skills from user history.
 * - SuggestSkillsFromHistoryInput - The input type for the suggestSkillsFromHistory function.
 * - SuggestSkillsFromHistoryOutput - The return type for the suggestSkillsFromHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSkillsFromHistoryInputSchema = z.object({
  professionalHistory: z
    .string()
    .describe('The user provided professional history.'),
});
export type SuggestSkillsFromHistoryInput = z.infer<typeof SuggestSkillsFromHistoryInputSchema>;

const SuggestSkillsFromHistoryOutputSchema = z.object({
  suggestedSkills: z
    .array(z.string())
    .describe('An array of suggested skills based on the professional history.'),
});
export type SuggestSkillsFromHistoryOutput = z.infer<typeof SuggestSkillsFromHistoryOutputSchema>;

export async function suggestSkillsFromHistory(input: SuggestSkillsFromHistoryInput): Promise<SuggestSkillsFromHistoryOutput> {
  return suggestSkillsFromHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSkillsFromHistoryPrompt',
  input: {schema: SuggestSkillsFromHistoryInputSchema},
  output: {schema: SuggestSkillsFromHistoryOutputSchema},
  prompt: `Based on the following professional history, suggest a list of relevant skills.

Professional History: {{{professionalHistory}}}

Skills:`,
});

const suggestSkillsFromHistoryFlow = ai.defineFlow(
  {
    name: 'suggestSkillsFromHistoryFlow',
    inputSchema: SuggestSkillsFromHistoryInputSchema,
    outputSchema: SuggestSkillsFromHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
