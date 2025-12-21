import CTASection from '@/components/CTASection';

export const metadata = {
    title: 'Careers | Sinbadnet',
    description: 'Join the team helping game publishers succeed in MENA.',
};

export default function CareersPage() {
    return (
        <>
            <section className="bg-neutral-900 text-white pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Join the Crew</h1>
                        <p className="text-xl text-neutral-400 leading-relaxed">
                            Help us bring the world's best games to the Middle East.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-32 bg-white text-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-neutral-900 mb-4">No Open Positions</h2>
                    <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
                        We don't have any specific openings right now, but we're always looking for talented localization editors and community managers.
                    </p>
                    <a
                        href="mailto:careers@sinbadnet.com"
                        className="inline-block px-8 py-3 bg-neutral-900 text-white font-bold rounded-lg hover:bg-neutral-800 transition-colors"
                    >
                        Email your Resume
                    </a>
                </div>
            </section>
        </>
    );
}
