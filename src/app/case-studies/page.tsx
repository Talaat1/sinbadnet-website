import { getCaseStudies } from '@/lib/firestore-admin';
import CaseStudyGrid from '@/components/CaseStudyGrid';
import CTASection from '@/components/CTASection';
import { getSiteSettingsServer } from '@/lib/siteSettings.server';
import Image from 'next/image';

export const metadata = {
    title: 'Case Studies | Sinbadnet',
    description: 'See how we help global publishers succeed in the MENA market.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CaseStudiesPage() {
    const [caseStudies, settings] = await Promise.all([
        getCaseStudies(),
        getSiteSettingsServer()
    ]);
    return (
        <>
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {settings?.caseStudiesHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.caseStudiesHeroImage}
                            alt="Case Studies Background"
                            fill
                            className="object-cover opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-neutral-900/80" />
                    </div>
                )}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
                        <p className="text-xl text-neutral-300 leading-relaxed font-medium">
                            Real challenges. Real results. From scaling RPGs in the Gulf to managing crisis ops for major shooters.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-neutral-50 min-h-screen">
                <CaseStudyGrid initialCaseStudies={caseStudies} />
            </section>

            <CTASection />
        </>
    );
}
