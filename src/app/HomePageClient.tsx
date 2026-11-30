'use client';

import { caseStudiesPublished } from '@/lib/caseStudiesVisibility';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getServices, getCaseStudies } from '@/lib/firestore'; // Client SDK
import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings'; // Client SDK
import { Service, CaseStudy } from '@/lib/types';
import ServiceCard from '@/components/ServiceCard';
import CaseStudyCard from '@/components/CaseStudyCard';
import CTASection from '@/components/CTASection';
import TrustBar from '@/components/TrustBar';
import ProcessSteps from '@/components/ProcessSteps';
import { OrganizationJsonLd } from '@/components/JsonLd';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export default function Home() {
    const [loading, setLoading] = useState(true);
    const [services, setServices] = useState<Service[]>([]);
    const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const [sData, cData, setArgs] = await Promise.all([
                    getServices(),
                    caseStudiesPublished ? getCaseStudies() : Promise.resolve([]),
                    getSiteSettings()
                ]);

                setServices(sData);
                setCaseStudies(cData);
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load home data", error);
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
            <OrganizationJsonLd />
            {settings.visibility?.showHero !== false && (
                <section className="relative bg-neutral-900 pt-32 pb-40 overflow-hidden min-h-[85vh] flex items-center">

                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.heroBackgroundImage || '/hero-bg.png'}
                            alt="Background"
                            fill
                            className="object-cover opacity-25"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/40 via-neutral-900/60 to-neutral-900/90" />
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="max-w-4xl">
                            <h1
                                className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight not-italic"
                                dangerouslySetInnerHTML={{ __html: settings.heroTitle || '' }}
                            />
                            <div
                                className="text-xl md:text-2xl text-neutral-200 mb-12 max-w-2xl leading-relaxed drop-shadow-md font-medium opacity-90 rendered-html"
                                dangerouslySetInnerHTML={{ __html: settings.heroSubtitle || '' }}
                            />
                            <div className="flex flex-col sm:flex-row gap-5">
                                <Link
                                    href="/contact"
                                    className="inline-flex justify-center items-center px-10 py-5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-2xl shadow-primary-500/20 hover:scale-105 active:scale-95"
                                    dangerouslySetInnerHTML={{ __html: settings.heroCtaPrimary || '' }}
                                />
                                <Link
                                    href="/services"
                                    className="inline-flex justify-center items-center px-10 py-5 bg-white/10 backdrop-blur-md text-white font-bold border border-white/20 rounded-xl hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
                                    dangerouslySetInnerHTML={{ __html: settings.heroCtaSecondary || '' }}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {settings.visibility?.showTrustBar !== false && (
                <TrustBar
                    text={settings.trustBarText}
                    partners={settings.partners}
                />
            )}

            {/* Services Overview */}
            {settings.visibility?.showServices !== false && (
                <section className="py-32 bg-neutral-50 dark:bg-neutral-900 transition-colors">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight">
                                {settings.homeServicesTitle || 'Everything you need to launch in MENA'}
                            </h2>
                            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-medium">
                                {settings.homeServicesSubtitle || "End-to-end publishing support tailored for the region's unique cultural landscape."}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                    </div>
                </section>
            )}

            {/* Why Sinbadnet - ABOUT */}
            {settings.visibility?.showAbout !== false && (
                <section className="py-32 bg-neutral-900 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-600/5 blur-[120px] rounded-full -mr-20"></div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                            <div>
                                <h2
                                    className="text-4xl md:text-5xl font-bold mb-8 tracking-tight rendered-html"
                                    dangerouslySetInnerHTML={{ __html: settings.aboutTitle || '' }}
                                />
                                <div
                                    className="text-neutral-400 text-xl mb-12 leading-relaxed opacity-90 rendered-html"
                                    dangerouslySetInnerHTML={{ __html: settings.aboutDescription || '' }}
                                />
                                <Link
                                    href="/services"
                                    className="inline-flex items-center px-8 py-4 border border-primary-500 text-primary-400 font-bold rounded-xl hover:bg-primary-600 hover:text-white transition-all group"
                                >
                                    View Services <ArrowRight size={20} className="ml-3 group-hover:translate-x-2 transition-transform" />
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {(settings.homeFeatures || [
                                    "MENA-Native Expertise",
                                    "Integrated Pipelines",
                                    "Scalable Teams",
                                    "Reliable Reporting",
                                    "Shipping Mindset",
                                    "Live-Ops Support"
                                ]).map((item) => (
                                    <div key={item} className="flex items-center space-x-4 bg-neutral-800/50 p-6 rounded-2xl border border-neutral-800 backdrop-blur-sm hover:border-primary-500/50 transition-colors group">
                                        <CheckCircle2 className="text-primary-500 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                                        <span className="font-bold text-lg">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {settings.visibility?.showProcess !== false && (
                <ProcessSteps
                    title={settings.processTitle}
                    subtitle={settings.processSubtitle}
                    steps={settings.processSteps}
                />
            )}

            {/* Case Studies */}
            {caseStudiesPublished && settings.visibility?.showNavPortfolio !== false && settings.visibility?.showPortfolio !== false && (
                <section className="py-32 bg-neutral-50 dark:bg-neutral-900 transition-colors">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-end mb-16">
                            <div>
                                <h2
                                    className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight"
                                >
                                    {settings.portfolioTitle || 'Success Stories'}
                                </h2>
                                <p className="text-xl text-neutral-600 font-medium">
                                    {settings.portfolioDescription || 'Real results for global publishers entering and scaling in MENA.'}
                                </p>
                            </div>
                            <Link href="/case-studies" className="hidden md:inline-flex items-center text-primary-600 font-bold hover:text-primary-700 text-lg group">
                                View more <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {caseStudies.slice(0, 3).map((study) => (
                                <CaseStudyCard key={study.slug} {...study} />
                            ))}
                        </div>

                        <div className="mt-16 text-center md:hidden">
                            <Link href="/case-studies" className="text-primary-600 font-bold text-xl px-8 py-4 bg-white border border-neutral-200 rounded-xl inline-block shadow-sm">
                                View more
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {settings.visibility?.showCta !== false && (
                <CTASection
                    title={settings.ctaTitle}
                    subtitle={settings.ctaSubtitle}
                    primaryBtnText={settings.ctaBtnText}
                    primaryBtnLink={settings.ctaBtnLink}
                />
            )}

        </>
    );
}
