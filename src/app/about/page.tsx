'use client';

import CTASection from '@/components/CTASection';
import { Award, Zap, Heart, Shield, Clock, Loader2 } from 'lucide-react';
import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function AboutPage() {
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const setArgs = await getSiteSettings();
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load about data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    // Icons for dynamic lists (cycling through them)
    // Note: In a real app, you might want to map specific icons to specific items if possible, 
    // or just use a generic list icon.
    const supportIcons = [Clock, Shield, Award, Zap];
    const valueIcons = [Award, Zap, Heart, Shield, Clock];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-950">
                <Loader2 className="animate-spin text-primary-500" size={48} />
            </div>
        );
    }

    return (
        <>
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {settings?.aboutHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.aboutHeroImage}
                            alt="About Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />

                    </div>
                )}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">{settings?.aboutHeroTitle || 'Building Bridges to MENA Gamers'}</h1>
                        <p className="text-xl text-neutral-300 leading-relaxed font-medium">
                            {settings?.aboutHeroDescription || 'Sinbadnet was founded to solve a simple problem: Global publishers wanted to enter the Middle East, but lacked the local expertise to do it right.'}
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white dark:bg-neutral-950 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6">{settings.aboutMissionTitle}</h2>
                            <div
                                className="text-lg text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed rendered-html"
                                dangerouslySetInnerHTML={{ __html: settings.aboutMissionDescription }}
                            />
                        </div>
                        <div className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-100 dark:border-neutral-800">
                            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">{settings.aboutSupportTitle}</h3>
                            <ul className="space-y-4">
                                {(settings.aboutSupportItems || []).map((item, index) => {
                                    const Icon = supportIcons[index % supportIcons.length];
                                    return (
                                        <li key={index} className="flex items-start">
                                            <Icon className="text-primary-600 mt-1 mr-3 flex-shrink-0" size={20} />
                                            <span className="text-neutral-700 dark:text-neutral-300">{item}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-neutral-50 dark:bg-neutral-900 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">{settings.aboutValuesTitle}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {(settings.aboutValues || []).map((value, index) => {
                            const Icon = valueIcons[index % valueIcons.length];
                            return (
                                <div key={index} className="bg-white dark:bg-neutral-950 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-center mb-4">
                                        <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">{value.name}</h3>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{value.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CTASection
                title={settings.aboutPartnerTitle || "Join our partner network"}
                subtitle={settings.aboutPartnerSubtitle}
                primaryBtnText={settings.aboutPartnerBtnText || "Contact Sales"}
                primaryBtnLink={settings.aboutPartnerBtnLink}
            />
        </>
    );
}
