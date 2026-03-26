'use client';

import { getVacancies } from '@/lib/firestore'; // Client SDK
import CTASection from '@/components/CTASection';
import { Briefcase, MapPin, Clock, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings'; // Client SDK
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Vacancy } from '@/lib/types';

export default function CareersPage() {
    const [loading, setLoading] = useState(true);
    const [vacancies, setVacancies] = useState<Vacancy[]>([]);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const [vData, setArgs] = await Promise.all([
                    getVacancies(),
                    getSiteSettings()
                ]);

                setVacancies(vData);
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load careers data", error);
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
            {/* Hero Section */}
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {settings?.careersHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.careersHeroImage}
                            alt="Careers Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />

                    </div>
                )}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">{settings?.careersHeroTitle || 'Join the Crew'}</h1>
                        <p className="text-xl text-neutral-300 leading-relaxed font-medium">
                            {settings?.careersHeroDescription || 'We are a team of gamers, localization experts, and community builders passionate about bringing the best games to the MENA region.'}
                        </p>
                    </div>
                </div>
            </section>

            {/* Vacancies List */}
            <section className="py-20 bg-white dark:bg-neutral-950 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Open Positions</h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400">
                            We are always looking for talent. If you don't see your role but think you'd be a great fit, email us anyway.
                        </p>
                    </div>

                    {vacancies.length === 0 ? (
                        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-100 dark:border-neutral-800">
                            <Briefcase className="mx-auto text-neutral-300 dark:text-neutral-600 mb-4" size={48} />
                            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">No open positions right now</h3>
                            <p className="text-neutral-500 dark:text-neutral-400 mb-6">
                                Check back later or follow us on LinkedIn for updates.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {vacancies.map((job) => (
                                <div key={job.id} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-900 transition-all group">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3
                                                    className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-500 transition-colors"
                                                    dangerouslySetInnerHTML={{ __html: job.title || '' }}
                                                />
                                                <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 text-xs font-bold rounded-full">
                                                    {job.department}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-6 text-sm text-neutral-500 dark:text-neutral-500 mb-4">
                                                <span className="flex items-center gap-1">
                                                    <MapPin size={16} /> <div dangerouslySetInnerHTML={{ __html: job.location || '' }} />
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock size={16} /> {job.type}
                                                </span>
                                            </div>
                                            <div className="text-neutral-600 dark:text-neutral-400 line-clamp-2 max-w-2xl" dangerouslySetInnerHTML={{ __html: job.description || '' }} />
                                        </div>
                                        <div className="flex-shrink-0">
                                            <a
                                                href={`mailto:careers@sinbadnet.com?subject=Application for ${job.title}`}
                                                className="inline-flex items-center px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold rounded-lg hover:bg-primary-600 dark:hover:bg-primary-400 transition-colors"
                                            >
                                                Apply Now
                                            </a>
                                        </div>
                                    </div>

                                    {/* Expandable Details (Optional, keeping it simple for now with mailto) */}
                                    {job.requirements && job.requirements.length > 0 && (
                                        <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800">
                                            <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-3">Key Requirements:</h4>
                                            <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
                                                {job.requirements.map((req, idx) => (
                                                    <li key={idx} dangerouslySetInnerHTML={{ __html: req || '' }} />
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <CTASection
                title="Can't find your role?"
                subtitle="If you don’t see a current opening that matches your experience, you’re welcome to submit your resume for future consideration."
                primaryBtnText="Send Your Resume"
                primaryBtnLink="mailto:careers@sinbadnet.com?subject=Spontaneous Application"
            />
        </>
    );
}

