"use client";

import { useState, useEffect, FormEvent } from 'react';
import { Mail, MapPin, Phone, Loader2 } from 'lucide-react';
import { getSiteSettings, SiteSettings } from '@/lib/siteSettings';
import { useForm } from '@formspree/react';

export default function ContactPage() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        async function loadData() {
            const data = await getSiteSettings();
            setSettings(data);
            setLoading(false);
        }
        loadData();
    }, []);

    // FORMSPREE INTEGRATION
    const [state, handleSubmit] = useForm("xlgrpovo");

    useEffect(() => {
        if (state.succeeded) {
            setSubmitted(true);
        }
    }, [state.succeeded]);

    return (
        <>
            <section className="bg-neutral-900 text-white pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 italic tracking-tight">
                            {settings?.contactTitle || 'Let’s Launch Your Game'}
                        </h1>
                        <p className="text-xl text-neutral-400 leading-relaxed font-medium">
                            {settings?.contactDescription || 'Tell us about your project. We’ll build a custom proposal for your MENA strategy.'}
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Form */}
                        <div>
                            {submitted ? (
                                <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center shadow-sm">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">Message Received!</h3>
                                    <p className="text-neutral-600">Thanks for reaching out. Our team will be in touch within 24 hours.</p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="mt-8 text-primary-600 font-bold hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-bold text-neutral-900 mb-2 uppercase tracking-wider">Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                required
                                                className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-bold text-neutral-900 mb-2 uppercase tracking-wider">Company</label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                required
                                                className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50"
                                                placeholder="Studio Name"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-bold text-neutral-900 mb-2 uppercase tracking-wider">Work Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50"
                                            placeholder="john@studio.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="services" className="block text-sm font-bold text-neutral-900 mb-2 uppercase tracking-wider">Interested Services</label>
                                        <select
                                            id="services"
                                            name="services"
                                            className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50"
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
                                        <label htmlFor="message" className="block text-sm font-bold text-neutral-900 mb-2 uppercase tracking-wider">Project Details</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            required
                                            className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-neutral-50"
                                            placeholder="Tell us about your game, timeline, and goals..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={state.submitting}
                                        className="w-full py-5 bg-neutral-900 text-white font-bold rounded-xl hover:bg-primary-600 transition-all shadow-xl hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {state.submitting ? 'Sending...' : 'Request A Proposal'}
                                    </button>
                                </form>
                            )}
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
                                            <a href={`mailto:${settings?.footerEmail}`} className="text-xl font-medium hover:text-primary-400 transition-colors">
                                                {settings?.footerEmail || 'hello@sinbadnet.com'}
                                            </a>
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center mr-6 shrink-0 border border-neutral-700">
                                            <MapPin className="text-primary-400" size={20} />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">Regional HQ</span>
                                            <span className="text-xl font-medium block whitespace-pre-line leading-snug">
                                                {settings?.contactAddress || 'Dubai Media City,\nDubai, UAE'}
                                            </span>
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center mr-6 shrink-0 border border-neutral-700">
                                            <Phone className="text-primary-400" size={20} />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">Phone Dial</span>
                                            <span className="text-xl font-medium block">
                                                {settings?.footerPhone || '+971 4 123 4567'}
                                            </span>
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
