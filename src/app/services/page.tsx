'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getServices } from '@/lib/firestore'; // Client SDK
import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings'; // Client SDK
import { Service } from '@/lib/types';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Image from 'next/image';

export default function ServicesPage() {
    const [loading, setLoading] = useState(true);
    const [services, setServices] = useState<Service[]>([]);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const [sData, setArgs] = await Promise.all([
                    getServices(),
                    getSiteSettings()
                ]);

                setServices(sData);
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load services data", error);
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
                {settings?.servicesHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.servicesHeroImage}
                            alt="Services Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />

                    </div>
                )}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">{settings?.servicesTitle || 'Our Services'}</h1>
                        <div
                            className="text-xl text-neutral-300 leading-relaxed font-medium rendered-html"
                            dangerouslySetInnerHTML={{ __html: settings?.servicesDescription || 'We provide a full-stack publishing support system. Choose individual services to plug into your pipeline, or partner with us for a full go-to-market strategy.' }}
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-neutral-50 dark:bg-neutral-900 transition-colors min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service) => (
                            <ServiceCard
                                key={service.slug}
                                slug={service.slug}
                                title={service.title}
                                description={service.shortDescription}
                                iconName={service.icon}
                                bullets={service.bullets}
                            />
                        ))}
                    </div>

                    <div className="mt-20 border-t border-neutral-200 dark:border-neutral-800 pt-12">
                        <h2 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white">{settings?.engagementTitle || 'Engagement Models'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {(settings?.engagementModels || [
                                { title: 'Project-Based', description: 'Best for LQA passes, asset production, or specific launch campaigns. Defined scope and deliverables.' },
                                { title: 'Retainer', description: 'Ideal for Community Management and ongoing Live-Ops marketing. Monthly dedicated hours.' },
                                { title: 'Embedded Team', description: 'We build a dedicated remote team that integrates directly into your Slack and workflows.' }
                            ]).map((model, index) => (
                                <div key={index} className="bg-white dark:bg-neutral-950 p-6 rounded-lg border border-neutral-200 dark:border-neutral-800">
                                    <h3 className="font-bold text-lg mb-2 text-neutral-900 dark:text-white">{model.title}</h3>
                                    <p className="text-neutral-600 dark:text-neutral-400 text-sm">{model.description}</p>
                                    # </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CTASection
                title={settings?.servicesCtaTitle || "Need a custom tailored plan?"}
                subtitle={settings?.servicesCtaSubtitle || "We can mix and match services to fit your budget and timeline."}
                primaryBtnText={settings?.servicesCtaBtnText || "Contact Us"}
            />
        </>
    );
}
