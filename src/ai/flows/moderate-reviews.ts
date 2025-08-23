'use server';
/**
 * @fileOverview An AI agent for moderating user-submitted supplement reviews.
 *
 * - moderateReview - A function that moderates a review and flags it if it contains profanity or violates predefined guidelines.
 * - ModerateReviewInput - The input type for the moderateReview function.
 * - ModerateReviewOutput - The return type for the moderateReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateReviewInputSchema = z.object({
  reviewText: z.string().describe('The text content of the supplement review.'),
  guidelines: z.string().describe('The predefined guidelines for review content.'),
});
export type ModerateReviewInput = z.infer<typeof ModerateReviewInputSchema>;

const ModerateReviewOutputSchema = z.object({
  isFlagged: z.boolean().describe('Whether the review is flagged for violating guidelines or containing profanity.'),
  flaggingReason: z
    .string()
    .optional()
    .describe('The reason the review was flagged, if applicable.'),
});
export type ModerateReviewOutput = z.infer<typeof ModerateReviewOutputSchema>;

export async function moderateReview(input: ModerateReviewInput): Promise<ModerateReviewOutput> {
  return moderateReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moderateReviewPrompt',
  input: {schema: ModerateReviewInputSchema},
  output: {schema: ModerateReviewOutputSchema},
  prompt: `You are an AI assistant tasked with moderating user-submitted supplement reviews. Your goal is to identify reviews that contain profanity or violate the following guidelines:

Guidelines: {{{guidelines}}}

Review Text: {{{reviewText}}}

Determine if the review should be flagged based on these criteria. If the review contains profanity or violates the guidelines, set isFlagged to true and provide a specific reason in flaggingReason. If the review is clean and complies with the guidelines, set isFlagged to false and leave flaggingReason blank.

Please adhere to the output schema strictly.`,
});

const moderateReviewFlow = ai.defineFlow(
  {
    name: 'moderateReviewFlow',
    inputSchema: ModerateReviewInputSchema,
    outputSchema: ModerateReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
