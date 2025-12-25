'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getSiteSettings, SiteSettings } from '@/lib/siteSettings';
import { Mail, MapPin, Phone, Linkedin, Twitter } from 'lucide-react';
import { navigation } from '@/lib/content';

export default function Footer() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const currentYear = new Date().getFullYear();

    interface NavItem {
        name: string;
        href: string;
        target?: string;
    }

    const [navLinks, setNavLinks] = useState<NavItem[]>(navigation);

    useEffect(() => {
        async function load() {
            const data = await getSiteSettings();
            setSettings(data);

            if (data?.companyProfilePdf) {
                setNavLinks(prev => prev.map(item =>
                    item.name === 'Company Profile'
                        ? { ...item, href: data.companyProfilePdf || '', target: '_blank' }
                        : item
                ));
            }
        }
        load();
    }, []);

    const getLink = (name: string) => navLinks.find(n => n.name === name) || { name, href: '#' };

    return (
        <footer className="bg-neutral-950 text-white pt-24 pb-12 border-t border-neutral-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="mb-6 block max-w-[160px]">
                            <Image
                                src="/logo.png"
                                alt="Sinbadnet"
                                width={160}
                                height={40}
                                className="w-auto h-auto brightness-0 invert" // Inverting to make it white for dark footer
                            />
                        </Link>
                        {settings?.footerTagline && (
                            <p
                                className="text-neutral-500 text-lg leading-relaxed max-w-xs font-medium"
                                dangerouslySetInnerHTML={{ __html: settings.footerTagline || '' }}
                            />
                        )}
                        {!settings?.footerTagline && (
                            <p className="text-neutral-500 text-lg leading-relaxed max-w-xs font-medium">
                                Scaling games in the MENA region with native localization, marketing, and community expertise.
                            </p>
                        )}
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-500 mb-8">Solutions</h3>
                        <ul className="space-y-4">
                            <li><Link href="/services/localization-lqa" className="text-neutral-400 hover:text-white transition-colors text-lg">Localization & LQA</Link></li>
                            <li><Link href="/services/marketing" className="text-neutral-400 hover:text-white transition-colors text-lg">Marketing & UA</Link></li>
                            <li><Link href="/services/community-management" className="text-neutral-400 hover:text-white transition-colors text-lg">Community Management</Link></li>
                            <li><Link href="/services/qa" className="text-neutral-400 hover:text-white transition-colors text-lg">Functional QA</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-500 mb-8">Company</h3>
                        <ul className="space-y-4">
                            <li><Link href={getLink('About').href} className="text-neutral-400 hover:text-white transition-colors text-lg">About Us</Link></li>
                            <li>
                                <Link
                                    href={getLink('Company Profile').href}
                                    target={getLink('Company Profile').target}
                                    className="text-neutral-400 hover:text-white transition-colors text-lg"
                                >
                                    Company Profile
                                </Link>
                            </li>
                            <li><Link href={getLink('Portfolio').href} className="text-neutral-400 hover:text-white transition-colors text-lg">Case Studies</Link></li>
                            <li><Link href={getLink('Contact').href} className="text-neutral-400 hover:text-white transition-colors text-lg">Contact</Link></li>
                            <li><Link href={getLink('Careers').href} className="text-neutral-400 hover:text-white transition-colors text-lg">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-500 mb-8">Get in Touch</h3>
                        <ul className="space-y-6">
                            <li className="flex items-center gap-3 text-neutral-400 text-lg">
                                <Mail size={18} className="text-primary-500" />
                                <div dangerouslySetInnerHTML={{ __html: settings?.footerEmail || 'hello@sinbadnet.com' }} />
                            </li>
                            <li className="flex items-start gap-4 text-neutral-400 text-lg">
                                <MapPin size={20} className="text-primary-500 shrink-0 mt-1.5" />
                                <div
                                    className="whitespace-pre-line leading-relaxed rendered-html text-neutral-400"
                                    dangerouslySetInnerHTML={{ __html: settings?.contactAddress || 'Dubai Media City\nDubai, UAE' }}
                                />
                            </li>
                        </ul>

                        {(settings?.footerLinkedIn || settings?.footerTwitter) && (
                            <div className="flex space-x-4 mt-8">
                                {settings?.footerLinkedIn && (
                                    <a href={settings.footerLinkedIn} target="_blank" className="p-3 bg-neutral-900 rounded-xl hover:bg-primary-600 transition-all">
                                        <Linkedin size={20} />
                                    </a>
                                )}
                                {settings?.footerTwitter && (
                                    <a href={settings.footerTwitter} target="_blank" className="p-3 bg-neutral-900 rounded-xl hover:bg-primary-600 transition-all">
                                        <Twitter size={20} />
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="border-t border-neutral-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-neutral-600 text-sm font-medium">
                        © {currentYear} Sinbadnet Global Publishing. All rights reserved.
                    </p>
                    <div className="flex space-x-8">
                        <Link href="/privacy-policy" className="text-neutral-600 hover:text-white text-sm transition-colors">Privacy Policy</Link>
                        <Link href="/terms-of-service" className="text-neutral-600 hover:text-white text-sm transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
