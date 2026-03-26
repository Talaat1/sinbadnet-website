'use client';

import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings';
import { Download, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function CompanyProfilePage() {
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const setArgs = await getSiteSettings();
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load company profile data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    // Array of slide images (1-14)
    const slides = Array.from({ length: 14 }, (_, i) => ({
        src: `/company-profile-slides/[SBN]_MENA_Gaming_Voyage_to_Success_2026_v2_Updated-${String(i + 1).padStart(2, '0')}.png`,
        alt: `Company Profile Slide ${i + 1}`
    }));

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-950">
                <Loader2 className="animate-spin text-primary-500" size={48} />
            </div>
        );
    }

    return (
        <div className="bg-neutral-950 min-h-screen flex flex-col items-center py-20 font-inter text-white selection:bg-primary-500/30 px-4">
            <div className="max-w-6xl w-full">
                <div className="mb-12 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">{settings?.companyProfileTitle || 'Company Profile'}</h1>
                    <p className="text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                        {settings?.companyProfileDescription || 'Discover our journey and capabilities in the MENA gaming market.'}
                    </p>
                </div>

                {/* Vertical display of slides */}
                <div className="space-y-8">
                    {slides.map((slide, index) => (
                        <div key={index} className="w-full rounded-xl overflow-hidden shadow-2xl border border-neutral-800">
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                width={1920}
                                height={1080}
                                className="w-full h-auto"
                                priority={index < 3} // Prioritize loading first 3 slides
                            />
                        </div>
                    ))}
                </div>

                {/* Download original PDF button */}
                {settings?.companyProfilePdf && (
                    <div className="mt-12 text-center">
                        <a
                            href={settings.companyProfilePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 border border-neutral-700"
                        >
                            <Download size={20} />
                            Download Full PDF
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
