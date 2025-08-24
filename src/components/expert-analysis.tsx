'use client';

import { generateExpertReview, GenerateExpertReviewOutput } from '@/ai/flows/generate-expert-review';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Info, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useEffect, useState, use } from 'react';
import { Skeleton } from './ui/skeleton';

interface ExpertAnalysisProps {
    name: string;
    category: string;
    description: string;
}

function ExpertAnalysisSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Info className="text-primary" />
                    Expert Analysis
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                        <ThumbsUp className="text-green-500" /> Advantages
                    </h3>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                        <ThumbsDown className="text-red-500" /> Disadvantages
                    </h3>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default function ExpertAnalysis({ name, category, description }: ExpertAnalysisProps) {
  const [analysis, setAnalysis] = useState<GenerateExpertReviewOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getAnalysis() {
      try {
        const result = await generateExpertReview({ name, category, description });
        setAnalysis(result);
      } catch (e) {
        console.error("Failed to generate expert analysis:", e);
        setError("Could not load expert analysis.");
      }
    }
    getAnalysis();
  }, [name, category, description]);

  if (error) {
    return null; // Don't render the card if there's an error
  }
  
  if (!analysis) {
    return <ExpertAnalysisSkeleton />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="text-primary" />
          Expert Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold flex items-center gap-2 mb-2 text-green-600 dark:text-green-500">
            <ThumbsUp /> Advantages
          </h3>
          <ul className="space-y-2 pl-2">
            {analysis.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 mt-0.5 text-green-500 shrink-0" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold flex items-center gap-2 mb-2 text-red-600 dark:text-red-500">
            <ThumbsDown /> Disadvantages
          </h3>
          <ul className="space-y-2 pl-2">
            {analysis.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2">
                 <Info className="w-5 h-5 mt-0.5 text-amber-500 shrink-0" />
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
