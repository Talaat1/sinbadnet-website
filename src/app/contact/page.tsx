'use client';

import { getSiteSettings, getDefaultSettings, SiteSettings } from '@/lib/siteSettings';
import { Mail, MapPin, Phone, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function ContactPage() {
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState<SiteSettings>(getDefaultSettings());

    useEffect(() => {
        async function loadData() {
            try {
                const setArgs = await getSiteSettings();
                if (setArgs) setSettings(setArgs);
            } catch (error) {
                console.error("Failed to load contact data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-950">
                <Loader2 className="animate-spin text-primary-500" size={48} />
            </div>
        );
    }

    return (
        <>
            <section className="relative bg-neutral-900 text-white pt-32 pb-24 overflow-hidden min-h-[400px] flex items-center">
                {/* Background Image */}
                {settings?.contactHeroImage && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={settings.contactHeroImage}
                            alt="Contact Background"
                            fill
                            className="object-cover opacity-60"
                            priority
                        />

                    </div>
                )}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <h1
                            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight not-italic"
                            dangerouslySetInnerHTML={{ __html: settings.contactTitle || '' }}
                        />
                        <div
                            className="text-xl text-neutral-300 leading-relaxed font-medium"
                            dangerouslySetInnerHTML={{ __html: settings.contactDescription || '' }}
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white dark:bg-neutral-950 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Form */}
                        <div>
                            <form action="https://formspree.io/f/xlgrpovo" method="POST" className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wider">Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full px-5 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50 dark:bg-neutral-900 dark:text-white"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="company" className="block text-sm font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wider">Company</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            required
                                            className="w-full px-5 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50 dark:bg-neutral-900 dark:text-white"
                                            placeholder="Studio Name"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wider">Work Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        className="w-full px-5 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50 dark:bg-neutral-900 dark:text-white"
                                        placeholder="john@studio.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="services" className="block text-sm font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wider">Interested Services</label>
                                    <select
                                        id="services"
                                        name="services"
                                        className="w-full px-5 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50 dark:bg-neutral-900 dark:text-white"
                                    >
                                        <option>Select a service...</option>
                                        <option>Full Publishing Support</option>
                                        <option>Localization & LQA</option>
                                        <option>Marketing & UA</option>
                                        <option>Community Management</option>
                                        <option>QA Testing</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wider">Project Details</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        className="w-full px-5 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50 dark:bg-neutral-900 dark:text-white"
                                        placeholder="Tell us about your game, timeline, and goals..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-5 bg-neutral-900 text-white font-bold rounded-xl hover:bg-primary-600 transition-all shadow-xl hover:scale-[1.01] active:scale-[0.99]"
                                >
                                    {settings.contactFormSubmitText || 'Request A Proposal'}
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-neutral-900 text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary-600/20 transition-all duration-500"></div>
                                <h3 className="text-2xl font-bold mb-8 relative z-10">Direct Reach</h3>
                                <ul className="space-y-10 relative z-10">
                                    <li className="flex items-start">
                                        <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center mr-6 shrink-0 border border-neutral-700">
                                            <Mail className="text-primary-400" size={20} />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">Email Us</span>
                                            <a href={`mailto:${settings.footerEmail}`} className="text-xl font-medium hover:text-primary-400 transition-colors">
                                                {settings.footerEmail}
                                            </a>
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center mr-6 shrink-0 border border-neutral-700">
                                            <MapPin className="text-primary-400" size={20} />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">Regional HQ</span>
                                            <div
                                                className="text-xl font-medium block whitespace-pre-line leading-snug rendered-html"
                                                dangerouslySetInnerHTML={{ __html: settings.contactAddress || '' }}
                                            />
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center mr-6 shrink-0 border border-neutral-700">
                                            <Phone className="text-primary-400" size={20} />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">Phone Dial</span>
                                            <div
                                                className="text-xl font-medium block rendered-html"
                                                dangerouslySetInnerHTML={{ __html: settings.footerPhone || '' }}
                                            />
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
