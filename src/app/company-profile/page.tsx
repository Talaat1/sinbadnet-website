import { getSiteSettingsServer } from '@/lib/siteSettings.server';
import { Download } from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/Header'; // Re-using Header as Navbar since we removed the duplicate import error earlier, or actually this should be LayoutWrapper logic. 
// Wait, this page is wrapped in LayoutWrapper automatically. I don't need to import Navbar/Footer here if I just render content.
// But earlier I manually added them because I thought they were missing. 
// Actually, let's keep it simple. This page is a fallback.

export const metadata = {
    title: 'Company Profile | Sinbadnet',
    description: 'Download our Company Profile.',
};

export default async function CompanyProfilePage() {
    const settings = await getSiteSettingsServer();

    // Array of slide images (1-14)
    const slides = Array.from({ length: 14 }, (_, i) => ({
        src: `/company-profile-slides/[SBN]_MENA_Gaming_Voyage_to_Success_2026_v2_Updated-${String(i + 1).padStart(2, '0')}.png`,
        alt: `Company Profile Slide ${i + 1}`
    }));

    return (
        <div className="bg-neutral-950 min-h-screen flex flex-col items-center py-20 font-inter text-white selection:bg-primary-500/30 px-4">
            <div className="max-w-6xl w-full">
                <div className="mb-12 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">{settings?.companyProfileTitle || 'Company Profile'}</h1>
                    <p className="text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                        {settings?.companyProfileDescription || 'Discover our journey and capabilities in the MENA gaming market.'}
                    </p>
                </div>

                {/* Vertical display of slides */}
                <div className="space-y-8">
                    {slides.map((slide, index) => (
                        <div key={index} className="w-full rounded-xl overflow-hidden shadow-2xl border border-neutral-800">
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                width={1920}
                                height={1080}
                                className="w-full h-auto"
                                priority={index < 3} // Prioritize loading first 3 slides
                            />
                        </div>
                    ))}
                </div>

                {/* Download original PDF button */}
                {settings?.companyProfilePdf && (
                    <div className="mt-12 text-center">
                        <a
                            href={settings.companyProfilePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 border border-neutral-700"
                        >
                            <Download size={20} />
                            Download Full PDF
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
