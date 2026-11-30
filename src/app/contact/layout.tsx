import { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: { canonical: '/contact' },
    title: 'Contact Us | Sinbadnet',
    description: 'Get in touch with our team to discuss your MENA publishing needs and discover how we can help your game succeed.',
    openGraph: {
        title: 'Contact Us | Sinbadnet',
        description: 'Get in touch with our team to discuss your MENA publishing needs.',
        url: 'https://sinbadnet.com/contact',
        type: 'website',
    },
    twitter: {
        card: 'summary',
        title: 'Contact Us | Sinbadnet',
        description: 'Get in touch with our team to discuss your MENA publishing needs.',
    },
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
