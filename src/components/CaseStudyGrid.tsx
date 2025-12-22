'use client';

import { useState } from 'react';
import { CaseStudy } from '@/lib/types';
import CaseStudyCard from '@/components/CaseStudyCard';

interface CaseStudyGridProps {
    initialCaseStudies: CaseStudy[];
}

export default function CaseStudyGrid({ initialCaseStudies }: CaseStudyGridProps) {
    const [activeCategory, setActiveCategory] = useState<string>('All');

    // Extract unique categories from case studies
    const categories = ['All', ...Array.from(new Set(initialCaseStudies.map(study => study.category)))];

    const filteredStudies = activeCategory === 'All'
        ? initialCaseStudies
        : initialCaseStudies.filter(study => study.category === activeCategory);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-4 mb-12">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${activeCategory === category
                            ? 'bg-primary-600 text-white'
                            : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredStudies.map((study) => (
                    <CaseStudyCard key={study.slug} {...study} />
                ))}
                {filteredStudies.length === 0 && (
                    <div className="col-span-full py-20 text-center text-neutral-500">
                        No case studies found for this category.
                    </div>
                )}
            </div>
        </div>
    );
}
