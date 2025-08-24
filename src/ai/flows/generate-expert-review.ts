'use server';
/**
 * @fileOverview An AI agent for generating an expert analysis of a supplement.
 *
 * - generateExpertReview - A function that generates a list of pros and cons for a supplement.
 * - GenerateExpertReviewInput - The input type for the generateExpertReview function.
 * - GenerateExpertReviewOutput - The return type for the generateExpertReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateExpertReviewInputSchema = z.object({
  name: z.string().describe('The name of the supplement.'),
  category: z.string().describe('The category of the supplement.'),
  description: z.string().describe('The description of the supplement.'),
});
export type GenerateExpertReviewInput = z.infer<typeof GenerateExpertReviewInputSchema>;

const GenerateExpertReviewOutputSchema = z.object({
  pros: z.array(z.string()).describe('A list of advantages or benefits of the supplement.'),
  cons: z.array(z.string()).describe('A list of disadvantages or potential drawbacks of the supplement.'),
});
export type GenerateExpertReviewOutput = z.infer<typeof GenerateExpertReviewOutputSchema>;

export async function generateExpertReview(input: GenerateExpertReviewInput): Promise<GenerateExpertReviewOutput> {
  return generateExpertReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateExpertReviewPrompt',
  input: {schema: GenerateExpertReviewInputSchema},
  output: {schema: GenerateExpertReviewOutputSchema},
  prompt: `You are a supplement expert and nutritionist. Your task is to provide a balanced and neutral expert analysis for a given supplement based on its name, category, and description.

Provide a list of 2-3 key advantages (pros) and 2-3 potential disadvantages or considerations (cons). The tone should be objective and informative.

Supplement Details:
- Name: {{{name}}}
- Category: {{{category}}}
- Description: {{{description}}}

Generate the pros and cons based on this information. Be concise and focus on the most important points a consumer should consider.`,
});

const generateExpertReviewFlow = ai.defineFlow(
  {
    name: 'generateExpertReviewFlow',
    inputSchema: GenerateExpertReviewInputSchema,
    outputSchema: GenerateExpertReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
