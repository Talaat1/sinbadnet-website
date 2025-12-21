import Link from 'next/link';
import { navigation } from '@/lib/content';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold text-white tracking-tight mb-4 block">
                            Sinbad<span className="text-primary-400">net</span>
                        </Link>
                        <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                            Scaling games in the MENA region with native localization, marketing, and community expertise.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">Services</h3>
                        <ul className="space-y-3">
                            <li><Link href="/services/localization-lqa" className="text-neutral-300 hover:text-white transition-colors">Localization & LQA</Link></li>
                            <li><Link href="/services/marketing" className="text-neutral-300 hover:text-white transition-colors">Marketing & UA</Link></li>
                            <li><Link href="/services/community-management" className="text-neutral-300 hover:text-white transition-colors">Community Management</Link></li>
                            <li><Link href="/services/qa" className="text-neutral-300 hover:text-white transition-colors">Functional QA</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">Company</h3>
                        <ul className="space-y-3">
                            <li><Link href="/about" className="text-neutral-300 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/case-studies" className="text-neutral-300 hover:text-white transition-colors">Case Studies</Link></li>
                            <li><Link href="/careers" className="text-neutral-300 hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="/contact" className="text-neutral-300 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">Get in Touch</h3>
                        <ul className="space-y-3">
                            <li className="text-neutral-300">hello@sinbadnet.com</li>
                            <li className="text-neutral-300">Dubai Media City<br />UAE</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-neutral-500 text-sm">
                        © {currentYear} Sinbadnet. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {/* Social placeholders */}
                        <div className="w-6 h-6 bg-neutral-800 rounded-full hover:bg-neutral-700 cursor-pointer"></div>
                        <div className="w-6 h-6 bg-neutral-800 rounded-full hover:bg-neutral-700 cursor-pointer"></div>
                        <div className="w-6 h-6 bg-neutral-800 rounded-full hover:bg-neutral-700 cursor-pointer"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
