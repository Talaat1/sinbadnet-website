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
            className="bg-white p-8 rounded-xl border border-neutral-200 hover:shadow-lg hover:border-primary-200 transition-all group h-full flex flex-col block"
        >
            <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-100 transition-colors">
                <Icon className="text-primary-600" size={24} />
            </div>

            <h3 className="text-xl font-bold text-neutral-900 mb-3" dangerouslySetInnerHTML={{ __html: title || '' }} />
            <div className="text-neutral-600 mb-6 flex-grow" dangerouslySetInnerHTML={{ __html: description || '' }} />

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
