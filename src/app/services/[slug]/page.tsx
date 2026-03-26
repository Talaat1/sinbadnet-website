import { notFound } from 'next/navigation';
import { getServices, getServiceBySlug } from '@/lib/firestore'; // Use Client SDK for build-time fetching
import { getSiteSettings } from '@/lib/siteSettings'; // Use Client SDK
import CTASection from '@/components/CTASection';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';
import Image from 'next/image';

interface Props {
    params: { slug: string };
}

// Helper to generate static paths at build time
export async function generateStaticParams() {
    try {
        const services = await getServices();
        console.log(`Found ${services.length} services for static generation.`);
        return services.map((service) => ({
            slug: service.slug,
        }));
    } catch (error) {
        console.error("Error generating static params for services:", error);
        // Return a safe fallback to prevent build failure "missing generateStaticParams" if empty array is the trigger (unlikely but possible)
        // Or just return empty array which means no pages.
        return [];
    }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const service = await getServiceBySlug(params.slug);
    if (!service) return { title: 'Service Not Found' };

    return {
        title: `${service.title} | Sinbadnet`,
        description: service.subtitle || service.shortDescription,
    };
}

export const dynamic = 'force-static'; // Static export
export const revalidate = false; // No revalidation for export

export default async function ServiceDetailPage({ params }: Props) {
    const [service, settings] = await Promise.all([
        getServiceBySlug(params.slug),
        getSiteSettings()
    ]);

    if (!service) {
        notFound();
    }

    return (
        <>
            {/* Hero */}
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {(service.heroImage || settings?.servicesHeroImage) && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={service.heroImage || settings?.servicesHeroImage || ''}
                            alt="Services Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />

                    </div>
                )}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-4xl">
                        <Link href="/services" className="text-primary-400 text-sm font-semibold mb-6 inline-block hover:text-white transition-colors">
                            &larr; Back to Services
                        </Link>
                        <h1
                            className="text-4xl md:text-5xl font-bold mb-6"
                            dangerouslySetInnerHTML={{ __html: service.title || '' }}
                        />
                        <div
                            className="text-xl md:text-2xl text-neutral-300 leading-relaxed font-light"
                            dangerouslySetInnerHTML={{ __html: service.subtitle || '' }}
                        />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-white dark:bg-neutral-950 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Left Column: What We Do & Deliverables */}
                        <div className="lg:col-span-8">
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">What We Do</h2>
                            <div
                                className="text-lg text-neutral-600 dark:text-neutral-300 mb-12 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: service.focus || '' }}
                            />

                            <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-8 mb-12 border border-neutral-100 dark:border-neutral-800">
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-6">Key Deliverables</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {service.deliverables?.map((item: string, idx: number) => (
                                        <div key={idx} className="flex items-start">
                                            <CheckCircle2 className="text-primary-600 mt-1 mr-3 flex-shrink-0" size={20} />
                                            <div className="text-neutral-700 dark:text-neutral-300 font-medium" dangerouslySetInnerHTML={{ __html: item || '' }} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8">How We Work</h2>
                            <div className="space-y-8">
                                {service.process?.map((step: any, idx: number) => (
                                    <div key={idx} className="flex">
                                        <div className="flex-shrink-0 mr-6">
                                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold text-sm">
                                                {idx + 1}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-neutral-900 dark:text-white mb-2" dangerouslySetInnerHTML={{ __html: step.title || '' }} />
                                            <div className="text-neutral-600 dark:text-neutral-400" dangerouslySetInnerHTML={{ __html: step.desc || '' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Why it Matters (Sticky) */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 bg-neutral-900 text-white rounded-xl p-8 shadow-xl">
                                <h3 className="text-xl font-bold mb-6 text-primary-400">Why It Matters</h3>
                                <ul className="space-y-6">
                                    {service.outcomes?.map((outcome: string, idx: number) => (
                                        <li key={idx} className="flex items-start">
                                            <ArrowRight className="text-primary-500 mt-1 mr-3 flex-shrink-0" size={18} />
                                            <div className="text-neutral-200 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: outcome || '' }} />
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-10 pt-8 border-t border-neutral-700">
                                    <Link
                                        href="/contact"
                                        className="block w-full text-center px-6 py-3 bg-white text-neutral-900 font-bold rounded-lg hover:bg-neutral-100 transition-colors"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection
                title={settings?.servicesCtaTitle}
                subtitle={settings?.servicesCtaSubtitle}
                primaryBtnText={settings?.servicesCtaBtnText}
            />
        </>
    );
}
