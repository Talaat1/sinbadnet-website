import { CaseStudyCardSkeleton } from '@/components/Skeleton';

export default function Loading() {
    return (
        <div className="bg-neutral-50 dark:bg-neutral-950 min-h-screen pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[...Array(3)].map((_, i) => (
                        <CaseStudyCardSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
