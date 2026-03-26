import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Services | Sinbadnet',
    description: 'Comprehensive game publishing services for the localized MENA market.',
};

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
