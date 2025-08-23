'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Review } from '@/types';

interface RatingsHistogramProps {
  reviews: Review[];
}

const RatingsHistogram = ({ reviews }: RatingsHistogramProps) => {
  const ratingCounts = [
    { name: '5', total: 0 },
    { name: '4', total: 0 },
    { name: '3', total: 0 },
    { name: '2', total: 0 },
    { name: '1', total: 0 },
  ];

  reviews.forEach(review => {
    const ratingIndex = 5 - Math.floor(review.rating);
    if (ratingIndex >= 0 && ratingIndex < 5) {
      ratingCounts[ratingIndex].total++;
    }
  });

  return (
    <ResponsiveContainer width="100%" height={150}>
      <BarChart data={ratingCounts} layout="vertical" margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
        <XAxis type="number" hide />
        <YAxis
          dataKey="name"
          type="category"
          axisLine={false}
          tickLine={false}
          tick={({ x, y, payload }) => (
            <g transform={`translate(${x},${y})`}>
              <text x={0} y={0} dy={4} textAnchor="end" fill="#666" fontSize={14} className="font-medium flex items-center">
                {payload.value}★
              </text>
            </g>
          )}
          width={20}
        />
        <Bar dataKey="total" barSize={12} radius={[4, 4, 4, 4]} fill="var(--color-chart-1)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RatingsHistogram;
