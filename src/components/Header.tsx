"use client";

import { caseStudiesPublished } from '@/lib/caseStudiesVisibility';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/lib/content';
import { ThemeToggle } from './ThemeToggle';

export default function Header() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [ctaText, setCtaText] = useState('Request a Proposal');
    const [ctaLink, setCtaLink] = useState('/contact');

    interface NavItem {
        name: string;
        href: string;
        target?: string;
    }

    const [navLinks, setNavLinks] = useState<NavItem[]>(navigation);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                // Dynamic import to avoid server-side issues if any, though this is a client component
                const { getSiteSettings } = await import('@/lib/siteSettings');
                const settings = await getSiteSettings();
                if (settings) {
                    if (settings.navCtaText) setCtaText(settings.navCtaText);
                    if (settings.navCtaLink) setCtaLink(settings.navCtaLink);

                    // Update navigation labels and links
                    setNavLinks(prev => {
                        const filtered = prev.map(item => {
                            let newItem = { ...item };

                            // Override Label
                            if (item.name === 'Home') newItem.name = settings.navLabelHome || 'Home';
                            if (item.name === 'About') newItem.name = settings.navLabelAbout || 'About';
                            if (item.name === 'Services') newItem.name = settings.navLabelServices || 'Services';
                            if (item.name === 'Portfolio') newItem.name = settings.navLabelPortfolio || 'Portfolio';
                            if (item.name === 'Company Profile') newItem.name = settings.navLabelCompanyProfile || 'Company Profile';
                            if (item.name === 'Careers') newItem.name = settings.navLabelCareers || 'Careers';
                            if (item.name === 'Contact') newItem.name = settings.navLabelContact || 'Contact';

                            return newItem;
                        });

                        // Filter based on visibility
                        return filtered.filter(item => {
                            if (item.href === '/case-studies' && !caseStudiesPublished) return false;
                        if (!settings.visibility) return true;

                            // Check visibility flags
                            if (item.href === '/' && settings.visibility.showNavHome === false) return false;
                            if (item.href === '/about' && settings.visibility.showNavAbout === false) return false;
                            if (item.href === '/services' && settings.visibility.showNavServices === false) return false;
                            if (item.href === '/case-studies' && settings.visibility.showNavPortfolio === false) return false;
                            if (item.href === '/company-profile' && settings.visibility.showNavCompanyProfile === false) return false;
                            if (item.href === '/careers' && settings.visibility.showNavCareers === false) return false;
                            if (item.href === '/contact' && settings.visibility.showNavContact === false) return false;

                            return true;
                        });
                    });
                }
            } catch (error) {
                console.error("Failed to load header settings", error);
            } finally {
                setIsLoaded(true);
            }
        };
        fetchSettings();
    }, []);

    return (
        <header className="fixed w-full bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm z-50 border-b border-neutral-100 dark:border-neutral-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center">
                            <Image
                                src="/logo.png"
                                alt="Sinbadnet"
                                width={160}
                                height={40}
                                className="h-10 w-auto"
                                priority
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className={`hidden md:flex items-center space-x-2 ${!isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`} aria-label="Main navigation">
                        {navLinks.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                target={item.target}
                                aria-current={pathname === item.href ? 'page' : undefined}
                                className={`px-4 py-2 rounded-full transition-all duration-200 ${pathname === item.href
                                    ? 'bg-primary-600/10 text-primary-600 font-bold'
                                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 font-medium'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href={ctaLink}
                            className="px-5 py-2.5 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
                        >
                            {ctaText}
                        </Link>
                        <ThemeToggle />
                    </nav>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-neutral-600 hover:text-neutral-900 p-2"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-800 shadow-xl">
                    <div className={`px-4 pt-2 pb-6 space-y-2 ${!isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
                        {navLinks.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`block px-3 py-3 text-base rounded-md ${pathname === item.href
                                    ? 'text-primary-600 bg-primary-50 font-bold'
                                    : 'text-neutral-600 hover:text-primary-600 hover:bg-neutral-50 font-medium'
                                    }`}
                                onClick={() => setIsOpen(false)}
                                target={item.target}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <div className="pt-4 mt-2 border-t border-neutral-100">
                            <Link
                                href={ctaLink}
                                className="block w-full text-center px-4 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                {ctaText}
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
