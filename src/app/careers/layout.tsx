import { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: { canonical: '/careers' },
    title: 'Careers | Sinbadnet',
    description: 'Join our team and help us build bridges to MENA gamers.',
};

export default function CareersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
