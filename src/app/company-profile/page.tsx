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

    return (
        <div className="bg-neutral-950 min-h-screen flex flex-col items-center justify-center font-inter text-white selection:bg-primary-500/30 p-4">
            <div className="max-w-xl w-full text-center">
                <div className="inline-flex items-center justify-center p-6 bg-primary-600/10 rounded-full mb-8">
                    <FileText size={64} className="text-primary-500" />
                </div>

                <h1 className="text-3xl font-bold mb-4">{settings?.companyProfileTitle || 'Company Profile'}</h1>

                <p className="text-neutral-400 mb-8 leading-relaxed">
                    {settings?.companyProfileDescription || 'You can download our complete company profile directly below.'}
                </p>

                {settings?.companyProfilePdf ? (
                    <a
                        href={settings.companyProfilePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 px-8 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-primary-900/20"
                    >
                        <Download size={24} />
                        Download PDF
                    </a>
                ) : (
                    <div className="p-6 bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400">
                        <p>The profile is currently being updated. Please check back soon.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
