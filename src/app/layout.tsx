import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { Inter, Outfit } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import LayoutWrapper from '@/components/LayoutWrapper';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
    title: 'Sinbadnet | Game Publishing Services for MENA',
    description: 'We help game publishers win in MENA with localization, marketing, community management, and QA services.',
    keywords: ['game publishing', 'MENA', 'localization', 'marketing', 'community management', 'QA', 'Middle East', 'gaming'],
    authors: [{ name: 'Sinbadnet' }],
    creator: 'Sinbadnet',
    publisher: 'Sinbadnet',
    metadataBase: new URL('https://sinbadnet.com'),
    alternates: {
        canonical: 'https://sinbadnet.com',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://sinbadnet.com',
        title: 'Sinbadnet | Game Publishing Services for MENA',
        description: 'We help game publishers win in MENA with localization, marketing, community management, and QA services.',
        siteName: 'Sinbadnet',
        images: [
            {
                url: '/hero-bg.png',
                width: 1200,
                height: 630,
                alt: 'Sinbadnet - Game Publishing Services for MENA',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sinbadnet | Game Publishing Services for MENA',
        description: 'We help game publishers win in MENA with localization, marketing, community management, and QA services.',
        images: ['/hero-bg.png'],
    },
    icons: {
        icon: '/logo.png',
        shortcut: '/logo.png',
        apple: '/logo.png',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

import { ThemeProvider } from '@/components/ThemeProvider';
import CookieConsent from '@/components/CookieConsent';
import Script from 'next/script';

// ... other imports ...

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
            <body className="flex flex-col min-h-screen bg-white dark:bg-neutral-950 dark:text-white transition-colors duration-300">
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <AuthProvider>
                        <LayoutWrapper>
                            {children}
                        </LayoutWrapper>
                    </AuthProvider>
                </ThemeProvider>
                <CookieConsent />
                {/* Google Analytics (gtag.js) */}
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-D8CK3J7R2D"
                    strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-D8CK3J7R2D');
                    `}
                </Script>
            </body>
        </html>
    );
}
