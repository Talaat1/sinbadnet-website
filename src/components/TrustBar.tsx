'use client';

import { useState } from 'react';

interface TrustBarProps {
    text?: string;
    partners?: { id: string; name: string; logo: string }[];
}

export default function TrustBar({ text, partners }: TrustBarProps) {
    const [isPaused, setIsPaused] = useState(false);

    // Fallback static items if no dynamic text/partners provided
    const items = [
        { title: "MENA-Native", desc: "On-ground teams in UAE & KSA" },
        { title: "Live-Ops Ready", desc: "24/7 support infrastructure" },
        { title: "Data-Driven", desc: "Publisher-friendly reporting" }
    ];

    const hasContent = text || (partners && partners.length > 0);

    return (
        <div className="bg-neutral-50 border-y border-neutral-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Text / Headline */}
                {text ? (
                    <div
                        className={`text-center text-neutral-600 font-medium rendered-html max-w-4xl mx-auto ${partners && partners.length > 0 ? 'mb-10 text-lg' : 'text-xl'}`}
                        dangerouslySetInnerHTML={{ __html: text }}
                    />
                ) : !hasContent && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-balance">
                        {items.map((item, idx) => (
                            <div key={idx} className={`flex flex-col items-center ${idx > 0 ? 'md:border-l border-neutral-200' : ''}`}>
                                <span className="text-2xl font-bold text-neutral-900 block mb-1">{item.title}</span>
                                <span className="text-neutral-600">{item.desc}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Partner Logos Grid */}
                {partners && partners.length > 0 && (
                    <>
                        {/* Mobile: Auto-scrolling Marquee */}
                        <div
                            className={`md:hidden relative w-full marquee-container ${isPaused ? 'overflow-x-auto' : 'overflow-hidden'}`}
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                            onTouchStart={() => setIsPaused(true)}
                            onTouchEnd={() => setIsPaused(false)}
                        >
                            <div
                                className="flex gap-12 px-4"
                                style={{
                                    width: 'fit-content',
                                    animation: 'scroll-marquee 30s linear infinite',
                                    animationPlayState: isPaused ? 'paused' : 'running'
                                }}
                            >
                                {/* 4x duplication for seamless scroll even with fast manual scrolling */}
                                {[...partners, ...partners, ...partners, ...partners].map((partner, idx) => (
                                    <div
                                        key={`${partner.id}-${idx}`}
                                        className="relative h-16 w-32 flex-shrink-0 transition-transform hover:scale-105"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={partner.logo}
                                            alt={partner.name}
                                            title={partner.name}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Desktop: Grid */}
                        <div className="hidden md:flex flex-wrap justify-center items-center gap-x-16 gap-y-10">
                            {partners.map((partner) => (
                                <div key={partner.id} className="relative h-20 w-40 md:h-24 md:w-52 transition-transform hover:scale-105">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        title={partner.name}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* CSS for auto-scroll animation and scrollbar hiding */}
                        <style jsx>{`
                            @keyframes scroll-marquee {
                                0% {
                                    transform: translateX(0);
                                }
                                100% {
                                    transform: translateX(-50%);
                                }
                            }

                            .marquee-container {
                                -ms-overflow-style: none;  /* IE and Edge */
                                scrollbar-width: none;  /* Firefox */
                            }

                            .marquee-container::-webkit-scrollbar {
                                display: none;  /* Chrome, Safari, Opera */
                            }
                        `}</style>
                    </>
                )}
            </div>
        </div>
    );
}
