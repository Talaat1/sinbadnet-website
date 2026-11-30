export const dynamic = 'force-static';
export const revalidate = false;

import { caseStudiesPublished } from '@/lib/caseStudiesVisibility';
import { notFound } from 'next/navigation';
import { getBuildCaseStudies, getBuildDetailSettings } from '@/lib/publicStaticContent';
import CTASection from '@/components/CTASection';
import { ArrowLeft, Calendar, FileText, Globe, Trophy } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';
import Image from 'next/image';

interface Props {
    params: { slug: string };
}

export async function generateStaticParams() {
    // Next static export requires a build-time param even when the section is off.
    // This placeholder renders a 404 and is removed from the final export.
    if (!caseStudiesPublished) return [{ slug: "__unpublished__" }];
    return (await getBuildCaseStudies()).map((entry) => ({ slug: entry.slug }));
}

async function getCaseStudyBySlug(slug: string) {
    if (!caseStudiesPublished) return undefined;
    return (await getBuildCaseStudies()).find((entry) => entry.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const study = await getCaseStudyBySlug(params.slug);
    if (!study) return { title: 'Case Study Not Found' };

    return {
        title: `${study.title} | Sinbadnet Case Study`,
        alternates: { canonical: `/case-studies/${encodeURIComponent(study.slug)}` },
        description: study.subtitle || study.shortDescription,
    };
}

export default async function CaseStudyDetailPage({ params }: Props) {
    if (!caseStudiesPublished) notFound();
    const [study, settings] = await Promise.all([
        getCaseStudyBySlug(params.slug),
        getBuildDetailSettings()
    ]);

    if (!study) {
        notFound();
    }

    return (
        <>
            {/* Hero */}
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {(study.heroImage || settings?.caseStudiesHeroImage) && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={study.heroImage || settings?.caseStudiesHeroImage || ''}
                            alt="Case Study Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />
                    </div>
                )}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-4xl">
                        <Link href="/case-studies" className="text-primary-400 text-sm font-semibold mb-6 inline-flex items-center hover:text-white transition-colors">
                            <ArrowLeft size={16} className="mr-2" /> Back to Case Studies
                        </Link>
                        <h1
                            className="text-4xl md:text-5xl font-bold mb-6"
                            dangerouslySetInnerHTML={{ __html: study.title || '' }}
                        />
                        <div className="flex flex-wrap gap-4 mb-8">
                            {study.tags?.map((tag: string, index: number) => (
                                <span key={index} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-white dark:bg-neutral-950 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left Column: Content */}
                        <div className="lg:col-span-8 space-y-12">
                            {/* Overview */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Project Overview</h2>
                                <div
                                    className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed rendered-html"
                                    dangerouslySetInnerHTML={{ __html: study.overview || '' }}
                                />
                            </div>

                            {/* Challenge */}
                            <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-8 border border-neutral-100 dark:border-neutral-800">
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">The Challenge</h3>
                                <div
                                    className="text-neutral-600 dark:text-neutral-300 leading-relaxed rendered-html"
                                    dangerouslySetInnerHTML={{ __html: study.challenge || '' }}
                                />
                            </div>

                            {/* Solution */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Our Solution</h2>
                                <div
                                    className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed rendered-html"
                                    dangerouslySetInnerHTML={{ __html: study.solution || '' }}
                                />
                            </div>

                            {/* Images Gallery (if any) - assuming images array exists or just using content */}
                            {study.gallery && study.gallery.length > 0 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {study.gallery.map((img: string, idx: number) => (
                                        <div key={idx} className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
                                            <Image
                                                src={img}
                                                alt={`Gallery image ${idx + 1}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Results */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Key Results</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    {study.results?.map((res: any, idx: number) => (
                                        <div key={idx} className="bg-primary-50 dark:bg-primary-900/10 p-6 rounded-xl border border-primary-100 dark:border-primary-900/30 text-center">
                                            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">{res.value}</div>
                                            <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400 uppercase tracking-wide">{res.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Key Info (Sticky) */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-8 shadow-sm">
                                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-6 uppercase tracking-wider">Project Info</h3>

                                <div className="space-y-6">
                                    {study.client && (
                                        <div className="flex items-start">
                                            <Globe className="text-primary-500 mt-1 mr-3 flex-shrink-0" size={20} />
                                            <div>
                                                <div className="text-xs font-bold text-neutral-500 uppercase tracking-wide mb-1">Client</div>
                                                <div className="font-medium text-neutral-900 dark:text-white">{study.client}</div>
                                            </div>
                                        </div>
                                    )}

                                    {study.services && study.services.length > 0 && (
                                        <div className="flex items-start">
                                            <FileText className="text-primary-500 mt-1 mr-3 flex-shrink-0" size={20} />
                                            <div>
                                                <div className="text-xs font-bold text-neutral-500 uppercase tracking-wide mb-1">Services</div>
                                                <div className="font-medium text-neutral-900 dark:text-white">
                                                    {study.services.join(', ')}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {study.year && (
                                        <div className="flex items-start">
                                            <Calendar className="text-primary-500 mt-1 mr-3 flex-shrink-0" size={20} />
                                            <div>
                                                <div className="text-xs font-bold text-neutral-500 uppercase tracking-wide mb-1">Year</div>
                                                <div className="font-medium text-neutral-900 dark:text-white">{study.year}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 pt-8 border-t border-neutral-100 dark:border-neutral-800">
                                    <h4 className="font-bold text-neutral-900 dark:text-white mb-2">Ready to start?</h4>
                                    <p className="text-sm text-neutral-500 mb-6">Let's achieve similar results for your title.</p>
                                    <Link
                                        href="/contact"
                                        className="block w-full text-center px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold rounded-lg hover:bg-primary-600 dark:hover:bg-primary-400 transition-colors"
                                    >
                                        Contact Us
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection
                title={settings?.caseStudiesCtaTitle}
                subtitle={settings?.caseStudiesCtaSubtitle}
                primaryBtnText={settings?.caseStudiesCtaBtnText}
            />
        </>
    );
}
