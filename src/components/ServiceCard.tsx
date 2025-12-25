import Link from 'next/link';
import { Globe, Megaphone, Users, CheckCircle, ArrowRight } from 'lucide-react';

const iconMap: Record<string, any> = {
    Globe,
    Megaphone,
    Users,
    CheckCircle,
};

interface ServiceCardProps {
    title: string;
    description: string;
    slug: string;
    iconName: string;
    bullets: string[];
}

export default function ServiceCard({ title, description, slug, iconName, bullets }: ServiceCardProps) {
    const Icon = iconMap[iconName] || Globe;

    return (
        <Link
            href={`/services/${slug}`}
            className="bg-white dark:bg-neutral-950 p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-900 transition-all group h-full flex flex-col block"
        >
            <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/40 transition-colors">
                <Icon className="text-primary-600 dark:text-primary-400" size={24} />
            </div>

            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3" dangerouslySetInnerHTML={{ __html: title || '' }} />
            <div className="text-neutral-600 dark:text-neutral-400 mb-6 flex-grow" dangerouslySetInnerHTML={{ __html: description || '' }} />

            <ul className="space-y-2 mb-8">
                {bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start text-sm text-neutral-600">
                        <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                        <div dangerouslySetInnerHTML={{ __html: bullet || '' }} />
                    </li>
                ))}
            </ul>

            <div className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 mt-auto group/link">
                Learn more <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
        </Link>
    );
}
