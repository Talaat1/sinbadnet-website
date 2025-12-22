import { getCaseStudies } from '@/lib/firestore-admin';
import CaseStudyCard from '@/components/CaseStudyCard';
import CTASection from '@/components/CTASection';

export const metadata = {
    title: 'Case Studies | Sinbadnet',
    description: 'See how we help global publishers succeed in the MENA market.',
};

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
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Simple Tabs/Filter Visual (Static for now as per requirements) */}
                    <div className="flex flex-wrap gap-4 mb-12">
                        <button className="px-5 py-2 rounded-full bg-primary-600 text-white font-medium text-sm">All</button>
                        <button className="px-5 py-2 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 font-medium text-sm transition-colors">Localization</button>
                        <button className="px-5 py-2 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 font-medium text-sm transition-colors">Marketing</button>
                        <button className="px-5 py-2 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 font-medium text-sm transition-colors">Community</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {caseStudies.map((study) => (
                            <CaseStudyCard key={study.slug} {...study} />
                        ))}
                        {/* Duplicate for grid fullness demo if needed, but keeping real data only for now */}
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
}
