'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Cookie } from 'lucide-react';

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Show banner after a short delay for better UX
            const timer = setTimeout(() => {
                setShowBanner(true);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setShowBanner(false);
        // Enable analytics here when implemented
        if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('consent', 'update', {
                analytics_storage: 'granted'
            });
        }
    };

    const declineCookies = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setShowBanner(false);
        // Disable analytics
        if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('consent', 'update', {
                analytics_storage: 'denied'
            });
        }
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 animate-in slide-in-from-bottom duration-500">
            <div className="max-w-6xl mx-auto bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800">
                <div className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
                            <Cookie className="text-primary-600 dark:text-primary-400" size={24} />
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                                We Value Your Privacy
                            </h3>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                                We use cookies to enhance your browsing experience, analyze site traffic, and personalize content.
                                By clicking "Accept All," you consent to our use of cookies. You can manage your preferences or
                                learn more in our{' '}
                                <Link
                                    href="/privacy-policy"
                                    className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
                                >
                                    Privacy Policy
                                </Link>.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={acceptCookies}
                                    className="px-6 py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                                >
                                    Accept All
                                </button>
                                <button
                                    onClick={declineCookies}
                                    className="px-6 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-bold rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-all"
                                >
                                    Decline
                                </button>
                                <Link
                                    href="/privacy-policy"
                                    className="px-6 py-3 text-neutral-700 dark:text-neutral-300 font-medium rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all text-center"
                                >
                                    Learn More
                                </Link>
                            </div>
                        </div>

                        <button
                            onClick={declineCookies}
                            className="flex-shrink-0 p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
                            aria-label="Close cookie banner"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
