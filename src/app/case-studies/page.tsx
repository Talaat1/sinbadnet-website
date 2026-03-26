'use client';

import { useEffect, useState } from 'react';
import { getCaseStudies } from '@/lib/firestore'; // Client SDK
import CaseStudyGrid from '@/components/CaseStudyGrid';
import CTASection from '@/components/CTASection';
import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings'; // Client SDK
import { CaseStudy } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';

export default function CaseStudiesPage() {
    const [loading, setLoading] = useState(true);
    const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const [cData, setArgs] = await Promise.all([
                    getCaseStudies(),
                    getSiteSettings()
                ]);

                setCaseStudies(cData);
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load portfolio data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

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
                {settings?.caseStudiesHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.caseStudiesHeroImage}
                            alt="Portfolio Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />

                    </div>
                )}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">{settings?.portfolioTitle || 'Portfolio'}</h1>
                        <div
                            className="text-xl text-neutral-300 leading-relaxed font-medium rendered-html"
                            dangerouslySetInnerHTML={{ __html: settings?.portfolioDescription || 'Real challenges. Real results. From scaling RPGs in the Gulf to managing crisis ops for major shooters.' }}
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-neutral-50 dark:bg-neutral-900 transition-colors min-h-screen">
                <CaseStudyGrid initialCaseStudies={caseStudies} />
            </section>

            <CTASection />
        </>
    );
}
