"use client";

import { useState, FormEvent } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <>
            <section className="bg-neutral-900 text-white pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Let’s Launch Your Game</h1>
                        <p className="text-xl text-neutral-400 leading-relaxed">
                            Tell us about your project. We’ll build a custom proposal for your MENA strategy.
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
                                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                                    <h3 className="text-2xl font-bold text-green-800 mb-2">Message Received!</h3>
                                    <p className="text-green-700">Thanks for reaching out. Our team will be in touch within 24 hours.</p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="mt-6 text-green-800 underline font-semibold"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-bold text-neutral-700 mb-2">Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                required
                                                className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-bold text-neutral-700 mb-2">Company</label>
                                            <input
                                                type="text"
                                                id="company"
                                                required
                                                className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                                placeholder="Studio Name"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-bold text-neutral-700 mb-2">Work Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                            placeholder="john@studio.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="services" className="block text-sm font-bold text-neutral-700 mb-2">Interested Services</label>
                                        <select
                                            id="services"
                                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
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
                                        <label htmlFor="message" className="block text-sm font-bold text-neutral-700 mb-2">Project Details</label>
                                        <textarea
                                            id="message"
                                            rows={5}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                            placeholder="Tell us about your game, timeline, and goals..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-lg"
                                    >
                                        Request Proposal
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100">
                                <h3 className="text-xl font-bold text-neutral-900 mb-6">Contact Information</h3>
                                <ul className="space-y-6">
                                    <li className="flex items-start">
                                        <Mail className="text-primary-600 mt-1 mr-4" />
                                        <div>
                                            <span className="block text-sm font-bold text-neutral-900">Email Us</span>
                                            <a href="mailto:hello@sinbadnet.com" className="text-neutral-600 hover:text-primary-600">hello@sinbadnet.com</a>
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <MapPin className="text-primary-600 mt-1 mr-4" />
                                        <div>
                                            <span className="block text-sm font-bold text-neutral-900">Headquarters</span>
                                            <span className="text-neutral-600 block">Dubai Media City, Building 2</span>
                                            <span className="text-neutral-600 block">Dubai, UAE</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start">
                                        <Phone className="text-primary-600 mt-1 mr-4" />
                                        <div>
                                            <span className="block text-sm font-bold text-neutral-900">Phone</span>
                                            <span className="text-neutral-600 block">+971 4 123 4567</span>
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
