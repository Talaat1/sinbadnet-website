import Link from 'next/link';
import Image from 'next/image';
import { services, caseStudies } from '@/lib/content';
import ServiceCard from '@/components/ServiceCard';
import CaseStudyCard from '@/components/CaseStudyCard';
import CTASection from '@/components/CTASection';
import TrustBar from '@/components/TrustBar';
import ProcessSteps from '@/components/ProcessSteps';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-neutral-900 pt-32 pb-40 overflow-hidden min-h-[800px] flex items-center">

                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/hero-bg.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-30"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/10 via-neutral-900/60 to-neutral-900/90" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-8 drop-shadow-lg">
                            We help game publishers <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">win in MENA.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-neutral-200 mb-10 max-w-2xl leading-relaxed drop-shadow-md">
                            Your boots on the ground for Arabic localization, influencer marketing, community management, and QA. We bridge the gap between global games and Arab players.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex justify-center items-center px-8 py-4 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
                            >
                                Request a Proposal
                            </Link>
                            <Link
                                href="/case-studies"
                                className="inline-flex justify-center items-center px-8 py-4 bg-white text-neutral-900 font-bold border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
                            >
                                View Case Studies
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <TrustBar />

            {/* Services Overview */}
            <section className="py-24 bg-neutral-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-4">Everything you need to launch in MENA</h2>
                        <p className="text-lg text-neutral-600">End-to-end publishing support tailored for the region.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

            {/* Why Sinbadnet */}
            <section className="py-24 bg-neutral-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for Publishers, Not Just Projects</h2>
                            <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                                We understand the live-ops cadence. Our teams are integrated into your pipeline, providing reliable outputs and distinct cultural expertise that generic agencies lack.
                            </p>
                            <Link
                                href="/about"
                                className="text-primary-400 font-semibold hover:text-white flex items-center group"
                            >
                                More about us <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                                "MENA-Native Expertise",
                                "Integrated Pipelines",
                                "Scalable Teams",
                                "Reliable Reporting",
                                "Shipping Mindset",
                                "Live-Ops Support"
                            ].map((item) => (
                                <div key={item} className="flex items-center space-x-3 bg-neutral-800 p-4 rounded-lg">
                                    <CheckCircle2 className="text-primary-500 flex-shrink-0" size={20} />
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <ProcessSteps />

            {/* Case Studies */}
            <section className="py-24 bg-neutral-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-neutral-900 mb-2">Success Stories</h2>
                            <p className="text-neutral-600">Real results for global publishers.</p>
                        </div>
                        <Link href="/case-studies" className="hidden md:inline-flex text-primary-600 font-semibold hover:text-primary-700">
                            View all <ArrowRight className="ml-2" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {caseStudies.slice(0, 3).map((study) => (
                            <CaseStudyCard key={study.slug} {...study} />
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link href="/case-studies" className="text-primary-600 font-bold">View all case studies</Link>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
