import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CaseStudyCardProps {
    slug: string;
    title: string;
    category: string;
    challenge: string;
    outcome: string;
    role: string;
}

export default function CaseStudyCard({ slug, title, category, challenge, outcome, role }: CaseStudyCardProps) {
    return (
        <Link
            href="/case-studies"
            className="bg-white rounded-xl overflow-hidden border border-neutral-200 hover:shadow-lg transition-all flex flex-col h-full block group"
        >
            <div className="bg-neutral-900 h-48 p-8 flex items-center justify-center text-center">
                <span className="text-neutral-500 font-medium text-sm uppercase tracking-wider">Case Study Placeholder Image</span>
            </div>

            <div className="p-8 flex flex-col flex-grow">
                <div className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">
                    {category}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4 line-clamp-2">
                    {title}
                </h3>

                <div className="space-y-4 mb-8 flex-grow">
                    <div>
                        <span className="text-xs text-neutral-500 font-bold uppercase block mb-1">Challenge</span>
                        <p className="text-sm text-neutral-600 line-clamp-3">{challenge}</p>
                    </div>
                    <div>
                        <span className="text-xs text-green-600 font-bold uppercase block mb-1">Outcome</span>
                        <p className="text-sm text-neutral-900 font-medium">{outcome}</p>
                    </div>
                </div>

                <div className="inline-flex items-center text-neutral-900 font-semibold hover:text-primary-600 transition-colors mt-auto">
                    View Case Study <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    );
}
