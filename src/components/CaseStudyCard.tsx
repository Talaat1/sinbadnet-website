import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface CaseStudyCardProps {
    slug: string;
    title: string;
    category: string;
    challenge: string;
    outcome: string;
    role: string;
    image?: string;
}

export default function CaseStudyCard({ slug, title, category, challenge, outcome, role, image }: CaseStudyCardProps) {
    return (
        <Link
            href="/case-studies"
            className="bg-white rounded-xl overflow-hidden border border-neutral-200 hover:shadow-lg transition-all flex flex-col h-full block group"
        >
            <div className="relative w-full min-h-[200px] max-h-[280px] bg-neutral-900 flex items-center justify-center overflow-hidden">
                {image ? (
                    <Image
                        src={image}
                        alt={title}
                        width={800}
                        height={400}
                        className="w-full h-auto max-h-[280px] object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center text-center p-8">
                        <span className="text-neutral-500 font-medium text-sm uppercase tracking-wider">Case Study Placeholder</span>
                    </div>
                )}
            </div>

            <div className="p-8 flex flex-col flex-grow">
                <div className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">
                    {category}
                </div>
                <h3
                    className="text-xl font-bold text-neutral-900 mb-4 line-clamp-2 rendered-html"
                    dangerouslySetInnerHTML={{ __html: title || '' }}
                />

                <div className="space-y-4 mb-8 flex-grow">
                    <div>
                        <span className="text-xs text-neutral-500 font-bold uppercase block mb-1">Challenge</span>
                        <div className="text-sm text-neutral-600 line-clamp-3" dangerouslySetInnerHTML={{ __html: challenge || '' }} />
                    </div>
                    <div>
                        <span className="text-xs text-green-600 font-bold uppercase block mb-1">Outcome</span>
                        <div className="text-sm text-neutral-900 font-medium" dangerouslySetInnerHTML={{ __html: outcome || '' }} />
                    </div>
                </div>

                <div className="inline-flex items-center text-neutral-900 font-semibold hover:text-primary-600 transition-colors mt-auto">
                    View Case Study <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    );
}
