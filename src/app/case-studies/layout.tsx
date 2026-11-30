import { caseStudiesPublished } from '@/lib/caseStudiesVisibility';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
    alternates: { canonical: '/case-studies/' },
    title: 'Portfolio | Sinbadnet',
    description: 'See how we help global publishers succeed in the MENA market.',
};

export default function CaseStudiesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    if (!caseStudiesPublished) notFound();
    return <>{children}</>;
}
