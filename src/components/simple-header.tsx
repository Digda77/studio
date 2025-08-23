'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';

interface SimpleHeaderProps {
    title: string;
}

const SimpleHeader = ({ title }: SimpleHeaderProps) => {
    const router = useRouter();

    return (
        <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b">
            <div className="container mx-auto px-4 h-16 flex items-center">
                <Button variant="ghost" size="icon" className="-ml-2" onClick={() => router.back()}>
                    <ChevronLeft className="h-6 w-6" />
                </Button>
                <h1 className="text-lg font-bold mx-auto pr-8">{title}</h1>
            </div>
        </header>
    )
}

export default SimpleHeader;
