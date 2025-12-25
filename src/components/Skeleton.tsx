export default function Skeleton({ className = '' }: { className?: string }) {
    return (
        <div className={`animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-xl ${className}`} />
    );
}

export function CardSkeleton() {
    return (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800">
            <Skeleton className="h-12 w-12 mb-6 rounded-xl" />
            <Skeleton className="h-6 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-5/6 mb-4" />
            <div className="space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
            </div>
        </div>
    );
}

export function CaseStudyCardSkeleton() {
    return (
        <div className="group bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
            <Skeleton className="h-64 w-full rounded-none" />
            <div className="p-8">
                <Skeleton className="h-6 w-32 mb-4 rounded-full" />
                <Skeleton className="h-8 w-3/4 mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
            </div>
        </div>
    );
}
