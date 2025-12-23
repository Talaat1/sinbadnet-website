import CTASection from '@/components/CTASection';
import { Award, Zap, Heart, Shield, Clock } from 'lucide-react';
import { getSiteSettingsServer } from '@/lib/siteSettings.server';
import Image from 'next/image';

export const metadata = {
    title: 'About Us | Sinbadnet',
    description: 'We are your game publishing partners in the MENA region.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AboutPage() {
    const settings = await getSiteSettingsServer();
    const values = [
        { name: 'Quality', icon: Award, desc: 'We don’t just translate; we culturalize. Every asset typically goes through 3 layers of review.' },
        { name: 'Speed', icon: Zap, desc: 'Live-ops moves fast. We match your sprint cadence and deliver on time, every time.' },
        { name: 'Ownership', icon: Heart, desc: 'We treat your game like our own. If we see an issue, we flag it, even if it’s outside our scope.' },
        { name: 'Reliability', icon: Shield, desc: 'No ghosting. No excuses. Consistent communication and reporting you can trust.' },
    ];

    return (
        <>
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {settings?.aboutHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.aboutHeroImage}
                            alt="About Background"
                            fill
                            className="object-cover opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-neutral-900/80" />
                    </div>
                )}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Building Bridges to MENA Gamers</h1>
                        <p className="text-xl text-neutral-300 leading-relaxed font-medium">
                            Sinbadnet was founded to solve a simple problem: Global publishers wanted to enter the Middle East, but lacked the local expertise to do it right.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Mission</h2>
                            <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                                To empower game developers to unlock the full potential of the Arabic-speaking world through authentic, high-quality, and data-driven publishing services.
                            </p>
                            <p className="text-lg text-neutral-600 leading-relaxed">
                                We believe that MENA players deserve games that feel native, not translated. We strive to raise the bar for localization and community engagement in the region.
                            </p>
                        </div>
                        <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100">
                            <h3 className="text-xl font-bold text-neutral-900 mb-4">How We Support Publishers</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <Clock className="text-primary-600 mt-1 mr-3 flex-shrink-0" size={20} />
                                    <span className="text-neutral-700">Time-zone aligned support for EU and fast overlap with US studios.</span>
                                </li>
                                <li className="flex items-start">
                                    <Shield className="text-primary-600 mt-1 mr-3 flex-shrink-0" size={20} />
                                    <span className="text-neutral-700">Strict NDA compliance and secure data handling protocols.</span>
                                </li>
                                <li className="flex items-start">
                                    <Award className="text-primary-600 mt-1 mr-3 flex-shrink-0" size={20} />
                                    <span className="text-neutral-700">Teams led by senior industry veterans, not juniors.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-neutral-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-neutral-900">Our Values</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value) => (
                            <div key={value.name} className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
                                    <value.icon className="text-primary-600" size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-neutral-900 mb-2">{value.name}</h3>
                                <p className="text-sm text-neutral-600 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection title="Join our partner network" primaryBtnText="Contact Sales" />
        </>
    );
}
