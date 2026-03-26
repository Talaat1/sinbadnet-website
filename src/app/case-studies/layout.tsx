import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Portfolio | Sinbadnet',
    description: 'See how we help global publishers succeed in the MENA market.',
};

export default function CaseStudiesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
