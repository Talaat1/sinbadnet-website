import { getSiteSettingsServer } from '@/lib/siteSettings.server';
import { Download, FileText } from 'lucide-react';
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

    // Ensure link starts with / if it's not an external URL (http/https)
    // This fixes the issue where "file.pdf" breaks when accessed from "/company-profile"
    const getPdfUrl = (url: string | undefined): string | undefined => {
        if (!url) return undefined;
        if (url.startsWith('http') || url.startsWith('/')) return url;
        return `/${url}`;
    };

    const pdfUrl = getPdfUrl(settings?.companyProfilePdf);

    return (
        <div className="bg-neutral-950 min-h-screen flex flex-col items-center justify-center font-inter text-white selection:bg-primary-500/30 p-4">
            <div className="max-w-7xl w-full text-center">
                <div className="mb-10">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">{settings?.companyProfileTitle || 'Company Profile'}</h1>
                    <p className="text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                        {settings?.companyProfileDescription || 'View our complete company profile below.'}
                    </p>
                </div>

                {pdfUrl ? (
                    <div className="w-full flex flex-col items-center gap-8">
                        <object
                            data={pdfUrl}
                            type="application/pdf"
                            className="w-full h-[80vh] rounded-xl shadow-2xl border border-neutral-800 bg-neutral-900"
                            title="Company Profile"
                        >
                            <div className="flex flex-col items-center justify-center h-full text-neutral-400 p-8">
                                <p className="mb-4">Unable to display PDF directly.</p>
                                <a
                                    href={pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary-500 hover:text-primary-400 underline"
                                >
                                    Click here to download it.
                                </a>
                            </div>
                        </object>
                        <a
                            href={pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 border border-neutral-700"
                        >
                            <Download size={20} />
                            Download PDF Directly
                        </a>
                    </div>
                ) : (
                    <div className="p-12 bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400 max-w-xl mx-auto">
                        <p className="text-xl">The profile is currently being updated. Please check back soon.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
