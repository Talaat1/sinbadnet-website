'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { usePathname } from 'next/navigation';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isProtectedPage = pathname.startsWith('/admin') || pathname === '/login';

    if (isProtectedPage) {
        return <main className="min-h-screen">{children}</main>;
    }

    return (
        <>
            <Header />
            <main className="flex-grow pt-20">
                {children}
            </main>
            <Footer />
        </>
    );
}
