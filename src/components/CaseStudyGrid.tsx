'use client';

import { useState } from 'react';
import { CaseStudy } from '@/lib/types';
import CaseStudyCard from '@/components/CaseStudyCard';

interface CaseStudyGridProps {
    initialCaseStudies: CaseStudy[];
}

export default function CaseStudyGrid({ initialCaseStudies }: CaseStudyGridProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {initialCaseStudies.map((study) => (
                    <CaseStudyCard key={study.slug} {...study} />
                ))}
            </div>
        </div>
    );
}
