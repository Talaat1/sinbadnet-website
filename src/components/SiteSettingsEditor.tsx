'use client';

import { useState, useEffect } from 'react';
import { getSiteSettings, updateSiteSettings, SiteSettings } from '@/lib/siteSettings';
import { Save, Loader2 } from 'lucide-react';
import ImageUploader from './ImageUploader';
import RichTextEditor from './RichTextEditor';

export default function SiteSettingsEditor() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        const data = await getSiteSettings();
        setSettings(data);
        setLoading(false);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!settings) return;

        setSaving(true);
        try {
            await updateSiteSettings(settings);
            alert('✅ Settings saved successfully!');
        } catch (err) {
            alert('❌ Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="animate-spin text-primary-500" size={48} />
            </div>
        );
    }

    if (!settings) return <div className="text-white">Error loading settings</div>;

    const inputClasses = "w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500";

    return (
        <form onSubmit={handleSave} className="space-y-8">
            {/* Hero Section */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Hero Section</h3>

                <div className="space-y-6">
                    <ImageUploader
                        currentImageUrl={settings.heroBackgroundImage}
                        onImageUploaded={(url) => setSettings({ ...settings, heroBackgroundImage: url })}
                        folder="hero"
                        label="Hero Background Image"
                        sizeHint="Recommended: 1920x1080px (16:9), Max 1MB"
                    />

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Hero Title</label>
                        <RichTextEditor
                            content={settings.heroTitle}
                            onChange={(html) => setSettings({ ...settings, heroTitle: html })}
                            placeholder="Main headline for hero section"
                            minHeight="80px"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Hero Subtitle</label>
                        <RichTextEditor
                            content={settings.heroSubtitle}
                            onChange={(html) => setSettings({ ...settings, heroSubtitle: html })}
                            placeholder="Compelling subtitle for hero section"
                            minHeight="120px"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Primary CTA Text</label>
                            <RichTextEditor
                                content={settings.heroCtaPrimary}
                                onChange={(html) => setSettings({ ...settings, heroCtaPrimary: html })}
                                placeholder="Button text"
                                minHeight="60px"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Secondary CTA Text</label>
                            <RichTextEditor
                                content={settings.heroCtaSecondary}
                                onChange={(html) => setSettings({ ...settings, heroCtaSecondary: html })}
                                placeholder="Button text"
                                minHeight="60px"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">About / Why Choose Us</h3>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Section Title</label>
                        <RichTextEditor
                            content={settings.aboutTitle}
                            onChange={(html) => setSettings({ ...settings, aboutTitle: html })}
                            placeholder="Section title"
                            minHeight="80px"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">About Description</label>
                        <RichTextEditor
                            content={settings.aboutDescription}
                            onChange={(html) => setSettings({ ...settings, aboutDescription: html })}
                            placeholder="Why choose Sinbadnet..."
                            minHeight="150px"
                        />
                    </div>
                </div>
            </div>

            {/* Services Page Section */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Services Page Content</h3>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Page Title (Hero)</label>
                        <input
                            className={inputClasses}
                            value={settings.servicesTitle || ''}
                            onChange={e => setSettings({ ...settings, servicesTitle: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Page Description (Hero)</label>
                        <RichTextEditor
                            content={settings.servicesDescription}
                            onChange={(html) => setSettings({ ...settings, servicesDescription: html })}
                            placeholder="Services hero description..."
                            minHeight="100px"
                        />
                    </div>

                    <div className="p-4 bg-neutral-800/50 rounded-xl border border-neutral-700 mt-6">
                        <h4 className="text-sm font-bold text-primary-400 mb-4 uppercase tracking-wider">Services Bottom CTA</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">CTA Title</label>
                                <input
                                    className={inputClasses}
                                    value={settings.servicesCtaTitle || ''}
                                    onChange={e => setSettings({ ...settings, servicesCtaTitle: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">CTA Button Text</label>
                                <input
                                    className={inputClasses}
                                    value={settings.servicesCtaBtnText || ''}
                                    onChange={e => setSettings({ ...settings, servicesCtaBtnText: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-white mb-2">CTA Subtitle</label>
                                <input
                                    className={inputClasses}
                                    value={settings.servicesCtaSubtitle || ''}
                                    onChange={e => setSettings({ ...settings, servicesCtaSubtitle: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Engagement Models Title</label>
                        <input
                            className={inputClasses}
                            value={settings.engagementTitle || ''}
                            onChange={e => setSettings({ ...settings, engagementTitle: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            {/* Portfolio & Process sections */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Home Page Sections</h3>

                <div className="space-y-8">
                    {/* Services Overview */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-4 border-b border-neutral-700 pb-2">"Services Overview" Section</h4>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Section Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.homeServicesTitle || ''}
                                        onChange={e => setSettings({ ...settings, homeServicesTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Section Subtitle</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.homeServicesSubtitle || ''}
                                        onChange={e => setSettings({ ...settings, homeServicesSubtitle: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Process */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-4 border-b border-neutral-700 pb-2">"How We Work" Section</h4>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Section Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.processTitle || ''}
                                        onChange={e => setSettings({ ...settings, processTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Section Subtitle</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.processSubtitle || ''}
                                        onChange={e => setSettings({ ...settings, processSubtitle: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Portfolio */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-4 border-b border-neutral-700 pb-2">Portfolio Section</h4>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Portfolio Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.portfolioTitle || ''}
                                        onChange={e => setSettings({ ...settings, portfolioTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Portfolio Description</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.portfolioDescription || ''}
                                        onChange={e => setSettings({ ...settings, portfolioDescription: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Global CTA */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-4 border-b border-neutral-700 pb-2">Global CTA (Bottom of pages)</h4>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">CTA Title</label>
                                <RichTextEditor
                                    content={settings.ctaTitle}
                                    onChange={(html) => setSettings({ ...settings, ctaTitle: html })}
                                    minHeight="60px"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">CTA Subtitle</label>
                                <RichTextEditor
                                    content={settings.ctaSubtitle}
                                    onChange={(html) => setSettings({ ...settings, ctaSubtitle: html })}
                                    minHeight="60px"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Button Text</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.ctaBtnText || ''}
                                        onChange={e => setSettings({ ...settings, ctaBtnText: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Button Link</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.ctaBtnLink || ''}
                                        onChange={e => setSettings({ ...settings, ctaBtnLink: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Contact Page Content */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Request Proposal / Contact Page</h3>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Main Headline</label>
                        <RichTextEditor
                            content={settings.contactTitle}
                            onChange={(html) => setSettings({ ...settings, contactTitle: html })}
                            placeholder="Contact page headline"
                            minHeight="80px"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Introduction Text</label>
                        <RichTextEditor
                            content={settings.contactDescription}
                            onChange={(html) => setSettings({ ...settings, contactDescription: html })}
                            placeholder="Contact page intro..."
                            minHeight="100px"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Physical Address</label>
                        <RichTextEditor
                            content={settings.contactAddress}
                            onChange={(html) => setSettings({ ...settings, contactAddress: html })}
                            placeholder="Office address..."
                            minHeight="100px"
                        />
                    </div>
                </div>
            </div>

            {/* Footer & Global Contact */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Global Contact & Social Info</h3>

                {/* Navigation CTA */}
                <div className="mb-8 p-4 bg-neutral-800/50 rounded-xl border border-neutral-700">
                    <h4 className="text-sm font-bold text-primary-400 mb-4 uppercase tracking-wider">Navigation Bar</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Nav Button Text</label>
                            <input
                                className={inputClasses}
                                value={settings.navCtaText || ''}
                                onChange={e => setSettings({ ...settings, navCtaText: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Nav Button Link</label>
                            <input
                                className={inputClasses}
                                value={settings.navCtaLink || ''}
                                onChange={e => setSettings({ ...settings, navCtaLink: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Footer Tagline</label>
                        <RichTextEditor
                            content={settings.footerTagline}
                            onChange={(html) => setSettings({ ...settings, footerTagline: html })}
                            placeholder="Footer catchy phrase"
                            minHeight="80px"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Public Email</label>
                            <input
                                type="email"
                                className={inputClasses}
                                value={settings.footerEmail}
                                onChange={e => setSettings({ ...settings, footerEmail: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Public Phone</label>
                            <input
                                type="tel"
                                className={inputClasses}
                                value={settings.footerPhone}
                                onChange={e => setSettings({ ...settings, footerPhone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">LinkedIn URL</label>
                            <input
                                type="url"
                                className={inputClasses}
                                value={settings.footerLinkedIn || ''}
                                onChange={e => setSettings({ ...settings, footerLinkedIn: e.target.value })}
                                placeholder="https://..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Twitter/X URL</label>
                            <input
                                type="url"
                                className={inputClasses}
                                value={settings.footerTwitter || ''}
                                onChange={e => setSettings({ ...settings, footerTwitter: e.target.value })}
                                placeholder="https://..."
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Trust Bar */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Trust Bar</h3>

                <div>
                    <label className="block text-sm font-bold text-white mb-2">Trust Bar Text</label>
                    <RichTextEditor
                        content={settings.trustBarText}
                        onChange={(html) => setSettings({ ...settings, trustBarText: html })}
                        placeholder="e.g., Trusted by 50+ global developers"
                        minHeight="80px"
                    />
                </div>
            </div>

            {/* Page Hero Images */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Page Hero Backgrounds</h3>
                <p className="text-neutral-400 mb-6 text-sm">Upload custom background images for specific pages. If left blank, the default dark theme will be used.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ImageUploader
                        currentImageUrl={settings.contactHeroImage}
                        onImageUploaded={(url) => setSettings({ ...settings, contactHeroImage: url })}
                        folder="page-headers"
                        label="Contact Page Hero"
                        sizeHint="Recommended: 1920x600px, Max 1MB"
                    />
                    <ImageUploader
                        currentImageUrl={settings.careersHeroImage}
                        onImageUploaded={(url) => setSettings({ ...settings, careersHeroImage: url })}
                        folder="page-headers"
                        label="Careers Page Hero"
                        sizeHint="Recommended: 1920x600px, Max 1MB"
                    />
                    <ImageUploader
                        currentImageUrl={settings.aboutHeroImage}
                        onImageUploaded={(url) => setSettings({ ...settings, aboutHeroImage: url })}
                        folder="page-headers"
                        label="About Page Hero"
                        sizeHint="Recommended: 1920x600px, Max 1MB"
                    />
                    <ImageUploader
                        currentImageUrl={settings.servicesHeroImage}
                        onImageUploaded={(url) => setSettings({ ...settings, servicesHeroImage: url })}
                        folder="page-headers"
                        label="Services Page Hero"
                        sizeHint="Recommended: 1920x600px, Max 1MB"
                    />
                    <ImageUploader
                        currentImageUrl={settings.caseStudiesHeroImage}
                        onImageUploaded={(url) => setSettings({ ...settings, caseStudiesHeroImage: url })}
                        folder="page-headers"
                        label="Case Studies Page Hero"
                        sizeHint="Recommended: 1920x600px, Max 1MB"
                    />
                    <ImageUploader
                        currentImageUrl={settings.companyProfileHeroImage}
                        onImageUploaded={(url) => setSettings({ ...settings, companyProfileHeroImage: url })}
                        folder="page-headers"
                        label="Company Profile Page Hero"
                        sizeHint="Recommended: 1920x600px, Max 1MB"
                    />
                </div>
            </div>

            {/* Save Button */}
            <div className="sticky bottom-4 z-50">
                <button
                    type="submit"
                    disabled={saving}
                    className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-colors hover:scale-[1.01] active:scale-[0.99]"
                >
                    {saving ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Saving Evolution...
                        </>
                    ) : (
                        <>
                            <Save size={22} />
                            Save All Site Changes
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
