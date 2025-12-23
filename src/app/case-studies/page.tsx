import { getCaseStudies } from '@/lib/firestore-admin';
import CaseStudyGrid from '@/components/CaseStudyGrid';
import CTASection from '@/components/CTASection';

export const metadata = {
    title: 'Case Studies | Sinbadnet',
    description: 'See how we help global publishers succeed in the MENA market.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CaseStudiesPage() {
    const caseStudies = await getCaseStudies();
    return (
        <>
            <section className="bg-neutral-900 text-white pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
                        <p className="text-xl text-neutral-400 leading-relaxed">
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
