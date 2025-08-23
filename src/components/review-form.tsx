'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Star, Send } from 'lucide-react';
import { submitReviewAction, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';

const reviewSchema = z.object({
  price: z.number().min(1, 'Please rate the price/performance').max(5),
  taste: z.number().min(1, 'Please rate the taste').max(5),
  quality: z.number().min(1, 'Please rate the quality').max(5),
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  text: z.string().min(10, "Review must be at least 10 characters").max(2000),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

const RATING_CRITERIA = [
  { id: 'price', label: 'Preis/Leistung' },
  { id: 'taste', label: 'Geschmack' },
  { id: 'quality', label: 'Qualität' },
] as const;


interface ReviewFormProps {
  productId: string;
}

export const ReviewForm = ({ productId }: ReviewFormProps) => {
  const [initialState, setInitialState] = useState<FormState>(null);
  const [formState, formAction] = useFormState(submitReviewAction, initialState);
  const { toast } = useToast();

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      price: 0,
      taste: 0,
      quality: 0,
      title: '',
      text: '',
    },
  });

  const { formState: { isSubmitting }, setValue, watch } = form;
  const watchedRatings = watch(['price', 'taste', 'quality']);

  useEffect(() => {
    if (formState?.message) {
      toast({
        title: formState.type === 'success' ? 'Success!' : formState.type === 'warning' ? 'Heads up!' : 'Error',
        description: formState.message,
        variant: formState.type === 'error' ? 'destructive' : 'default',
      });

      if (formState.type === 'success') {
        form.reset();
      }
    }
  }, [formState, toast, form]);
  
  const handleRating = (criteria: keyof ReviewFormValues, rate: number) => {
    setValue(criteria, rate, { shouldValidate: true });
  };

  const formWithProductId = (data: FormData) => {
      data.append('productId', productId);
      return formAction(data);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Write a Review</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form action={formWithProductId} className="space-y-6">
            <div className="space-y-4">
              {RATING_CRITERIA.map((criterion, index) => (
                <FormField
                  key={criterion.id}
                  control={form.control}
                  name={criterion.id}
                  render={() => (
                    <FormItem>
                      <FormLabel>{criterion.label}</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                'w-8 h-8 cursor-pointer transition-colors',
                                star <= watchedRatings[index] ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                              )}
                              onClick={() => handleRating(criterion.id, star)}
                            />
                          ))}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>

            <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Review Title</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Best protein I've ever tried!" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Your Review</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Share your experience..." {...field} rows={5} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            
            <input type="hidden" name="price" value={watchedRatings[0]} />
            <input type="hidden" name="taste" value={watchedRatings[1]} />
            <input type="hidden" name="quality" value={watchedRatings[2]} />

            <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
              {isSubmitting ? 'Submitting...' : <>Submit Review <Send className="ml-2 h-4 w-4" /></>}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
