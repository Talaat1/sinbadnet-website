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
};

import { ThemeProvider } from '@/components/ThemeProvider';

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
            </body>
        </html>
    );
}
