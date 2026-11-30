import { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: { canonical: '/about' },
    title: 'About Us | Sinbadnet',
    description: 'We are your game publishing partners in the MENA region, providing localization, marketing, community management, and QA services.',
    openGraph: {
        title: 'About Us | Sinbadnet',
        description: 'We are your game publishing partners in the MENA region.',
        url: 'https://sinbadnet.com/about',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About Us | Sinbadnet',
        description: 'We are your game publishing partners in the MENA region.',
    },
};

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
