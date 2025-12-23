import Link from 'next/link';

interface CTASectionProps {
    title?: string;
    subtitle?: string;
    primaryBtnText?: string;
    primaryBtnLink?: string;
}

export default function CTASection({
    title = "Launching or scaling in MENA? Let’s talk.",
    subtitle = "We help global publishers navigate the region with confidence.",
    primaryBtnText = "Request a Proposal",
    primaryBtnLink = "/contact"
}: CTASectionProps) {
    return (
        <section className="bg-primary-900 py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <h2
                    className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight rendered-html text-balance"
                    dangerouslySetInnerHTML={{ __html: title || '' }}
                />
                <div
                    className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto rendered-html"
                    dangerouslySetInnerHTML={{ __html: subtitle || '' }}
                />
                <Link
                    href={primaryBtnLink}
                    className="inline-block px-8 py-4 bg-white text-primary-900 font-bold rounded-lg hover:bg-neutral-100 transition-colors shadow-lg text-lg"
                    dangerouslySetInnerHTML={{ __html: primaryBtnText || '' }}
                />
            </div>
        </section>
    );
}
