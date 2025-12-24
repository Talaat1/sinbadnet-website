import { getSiteSettingsServer } from '@/lib/siteSettings.server';
import { Download, FileText } from 'lucide-react';
import Image from 'next/image';

export const metadata = {
    title: 'Company Profile | Sinbadnet',
    description: 'Learn more about Sinbadnet mission, vision, and capabilities in the MENA region.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CompanyProfilePage() {
    const settings = await getSiteSettingsServer();

    return (
        <div className="bg-neutral-950 min-h-screen flex flex-col font-inter text-white selection:bg-primary-500/30">

            {/* Hero Section */}
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={settings?.companyProfileHeroImage || '/images/hero-company-profile.png'}
                        alt="Company Profile Background"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Company Profile</h1>
                    <p className="text-xl text-neutral-300 leading-relaxed font-medium max-w-2xl mx-auto">
                        Learn more about our mission, vision, and capabilities.
                    </p>
                </div>
            </section>

            <main className="flex-grow">
                <section className="py-24 px-4 bg-neutral-900 border-b border-neutral-800">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center justify-center p-4 bg-primary-600/10 rounded-full mb-8">
                            <FileText size={48} className="text-primary-500" />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Download Our Profile
                        </h2>

                        <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                            Get a comprehensive overview of Sinbadnet's localization, marketing, and community management services tailored for the MENA region.
                        </p>

                        {settings?.companyProfilePdf ? (
                            <a
                                href={settings.companyProfilePdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 px-8 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-primary-900/20"
                            >
                                <Download size={24} />
                                Download PDF Profile
                            </a>
                        ) : (
                            <div className="inline-block px-8 py-4 bg-neutral-800 rounded-xl border border-neutral-700 text-neutral-400">
                                <p>Company Profile is currently being updated. Please check back soon.</p>
                            </div>
                        )}
                    </div>
                </section>

                <section className="py-24 px-4">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold mb-8 text-center text-white">Why Partner With Us?</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800 hover:border-primary-500/30 transition-colors">
                                <h4 className="text-xl font-bold mb-4 text-primary-400">Native Expertise</h4>
                                <p className="text-neutral-400">We don't just translate; we culturalize. Our team consists of native gamers and specialists who understand the nuances of the Arab gaming community.</p>
                            </div>
                            <div className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800 hover:border-primary-500/30 transition-colors">
                                <h4 className="text-xl font-bold mb-4 text-primary-400">Full-Stack Support</h4>
                                <p className="text-neutral-400">From LQA to influencer campaigns and community management, we offer end-to-end publishing support to ensure your game succeeds in MENA.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
