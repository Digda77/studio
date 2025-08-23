'use server';

import { z } from 'zod';
import { moderateReview } from '@/ai/flows/moderate-reviews';
import { revalidatePath } from 'next/cache';

const reviewSchema = z.object({
  price: z.coerce.number().min(1).max(5),
  taste: z.coerce.number().min(1).max(5),
  quality: z.coerce.number().min(1).max(5),
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  text: z.string().min(10, "Review must be at least 10 characters").max(2000),
  productId: z.string(),
});

const REVIEW_GUIDELINES = `
- No profanity or hate speech.
- Do not include any personal information (names, emails, phone numbers).
- Do not make unverified medical claims or give medical advice.
- Reviews should be about the product's effectiveness, taste, mixability, side effects, etc.
- Be respectful to other users.
`;

export type FormState = {
  message: string;
  type: 'success' | 'error' | 'warning';
  errors?: {
    price?: string[];
    taste?: string[];
    quality?: string[];
    title?: string[];
    text?: string[];
  };
} | null;

export async function submitReviewAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    price: formData.get('price'),
    taste: formData.get('taste'),
    quality: formData.get('quality'),
    title: formData.get('title'),
    text: formData.get('text'),
    productId: formData.get('productId'),
  };

  const validatedFields = reviewSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      message: 'Please correct the errors below.',
      type: 'error',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { text, productId, price, taste, quality } = validatedFields.data;

  try {
    const moderationResult = await moderateReview({
      reviewText: text,
      guidelines: REVIEW_GUIDELINES,
    });
    
    const reviewData = {
        rating: { price, taste, quality },
        title: validatedFields.data.title,
        text: validatedFields.data.text,
        productId: validatedFields.data.productId,
    };

    // In a real app, you would save the review to a database here.
    // e.g., db.reviews.create({ ...reviewData, isFlagged: moderationResult.isFlagged, flaggingReason: moderationResult.flaggingReason });
    // For this demo, we'll just log the result.
    console.log('New review submitted (not saved):', { ...reviewData, ...moderationResult });

    revalidatePath(`/product/${productId}`);

    if (moderationResult.isFlagged) {
      return {
        message: `Review submitted and flagged for: ${moderationResult.flaggingReason}. An admin will review it shortly.`,
        type: 'warning',
      };
    }

    return {
      message: 'Thank you! Your review has been submitted successfully.',
      type: 'success',
    };
  } catch (error) {
    console.error('Error submitting review:', error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      type: 'error',
    };
  }
}
