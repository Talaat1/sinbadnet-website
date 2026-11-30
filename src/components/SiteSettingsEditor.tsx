'use client';

import { useState, useEffect } from 'react';
import { getSiteSettings, updateSiteSettings, SiteSettings } from '@/lib/siteSettings';
import { useAuth } from '@/contexts/AuthContext';
import { Save, Loader2 } from 'lucide-react';
import ImageUploader from './ImageUploader';
import FileUploader from './FileUploader';
import RichTextEditor from './RichTextEditor';

interface SiteSettingsEditorProps {
    section?: 'home' | 'about' | 'services' | 'portfolio' | 'careers' | 'company-profile' | 'contact' | 'global' | 'visibility' | 'all';
}

export default function SiteSettingsEditor({ section = 'all' }: SiteSettingsEditorProps) {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [initialSettings, setInitialSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const { user } = useAuth();

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        const data = await getSiteSettings();
        setSettings(data);
        setInitialSettings(JSON.parse(JSON.stringify(data))); // Deep copy for safety
        setLoading(false);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!settings || !initialSettings) return;

        setSaving(true);
        try {
            // Calculate what actually changed
            const changes: Record<string, { before: any; after: any }> = {};
            Object.keys(settings).forEach(key => {
                if (JSON.stringify(settings[key as keyof SiteSettings]) !== JSON.stringify(initialSettings[key as keyof SiteSettings])) {
                    changes[key] = {
                        before: initialSettings[key as keyof SiteSettings],
                        after: settings[key as keyof SiteSettings]
                    };
                }
            });

            // If nothing changed, don't save
            if (Object.keys(changes).length === 0) {
                alert('ℹ️ No changes detected');
                setSaving(false);
                return;
            }

            await updateSiteSettings(settings);

            // Log the action with ONLY the changed fields
            if (user?.email) {
                const { logAdminAction } = await import('@/lib/logging');

                // Create a readable summary
                const changedFields = Object.keys(changes);
                const summary = changedFields.length === 1
                    ? `Changed ${changedFields[0]}`
                    : `Changed ${changedFields.length} fields: ${changedFields.slice(0, 3).join(', ')}${changedFields.length > 3 ? '...' : ''}`;

                await logAdminAction(
                    user.email,
                    'UPDATE_SETTINGS',
                    summary,
                    { section, changedFields: changedFields.length },
                    changes // <--- Pass ONLY the changed fields with before/after
                );
            }

            // Update initial settings to current after successful save
            setInitialSettings(JSON.parse(JSON.stringify(settings)));

            alert(`✅ Settings saved successfully! (${Object.keys(changes).length} field${Object.keys(changes).length > 1 ? 's' : ''} updated)`);
        } catch (err) {
            console.error(err);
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

    // Toggle switch component
    const Toggle = ({ label, value, onChange }: { label: string, value: boolean, onChange: (val: boolean) => void }) => (
        <label className="flex items-center cursor-pointer group">
            <div className="relative">
                <input
                    type="checkbox"
                    className="sr-only"
                    checked={value}
                    onChange={(e) => onChange(e.target.checked)}
                />
                <div className={`block w-12 h-7 rounded-full transition-colors ${value ? 'bg-primary-600' : 'bg-neutral-700 group-hover:bg-neutral-600'}`}></div>
                <div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform duration-200 transform ${value ? 'translate-x-5' : ''}`}></div>
            </div>
            <div className="ml-3 text-sm font-bold text-neutral-300 group-hover:text-white transition-colors">{label}</div>
        </label>
    );

    return (
        <form onSubmit={handleSave} className="space-y-8">

            {/* 0. SECTION VISIBILITY (NEW) */}
            {(section === 'all' || section === 'visibility' || section === 'home') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">👁️ Section Visibility</h3>
                    <p className="text-sm text-neutral-500 mb-8">Toggle the visibility of sections on the website without changing code.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="space-y-4 bg-neutral-800/20 p-6 rounded-xl border border-neutral-800">
                            <h4 className="text-xs font-black text-primary-400 uppercase tracking-widest mb-4">Home Page Sections</h4>
                            <Toggle
                                label="Hero Section"
                                value={settings.visibility?.showHero !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showHero: val } })}
                            />
                            <Toggle
                                label="Trust Bar"
                                value={settings.visibility?.showTrustBar !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showTrustBar: val } })}
                            />
                            <Toggle
                                label="Services Overview"
                                value={settings.visibility?.showServices !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showServices: val } })}
                            />
                            <Toggle
                                label="About Summary"
                                value={settings.visibility?.showAbout !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showAbout: val } })}
                            />
                            <Toggle
                                label="Process (How We Work)"
                                value={settings.visibility?.showProcess !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showProcess: val } })}
                            />
                            <Toggle
                                label="Case Studies (Home Section)"
                                value={settings.visibility?.showPortfolio !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showPortfolio: val } })}
                            />
                            <Toggle
                                label="Global CTA"
                                value={settings.visibility?.showCta !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showCta: val } })}
                            />
                        </div>

                        <div className="space-y-4 bg-neutral-800/20 p-6 rounded-xl border border-neutral-800">
                            <h4 className="text-xs font-black text-primary-400 uppercase tracking-widest mb-4">Main Navigation Links</h4>
                            <Toggle
                                label="Home Link"
                                value={settings.visibility?.showNavHome !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavHome: val } })}
                            />
                            <Toggle
                                label="About Link"
                                value={settings.visibility?.showNavAbout !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavAbout: val } })}
                            />
                            <Toggle
                                label="Services Link"
                                value={settings.visibility?.showNavServices !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavServices: val } })}
                            />
                            <Toggle
                                label="Case Studies Pages (requires a new site deployment)"
                                value={settings.visibility?.showNavPortfolio !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavPortfolio: val } })}
                            />
                            <Toggle
                                label="Company Profile Link"
                                value={settings.visibility?.showNavCompanyProfile !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavCompanyProfile: val } })}
                            />
                            <Toggle
                                label="Careers Link"
                                value={settings.visibility?.showNavCareers !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavCareers: val } })}
                            />
                            <Toggle
                                label="Contact Link"
                                value={settings.visibility?.showNavContact !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showNavContact: val } })}
                            />
                        </div>

                        <div className="space-y-4 bg-neutral-800/20 p-6 rounded-xl border border-neutral-800">
                            <h4 className="text-xs font-black text-primary-400 uppercase tracking-widest mb-4">Footer Visibility</h4>
                            <Toggle
                                label="Footer Solutions List"
                                value={settings.visibility?.showFooterSolutions !== false}
                                onChange={(val) => setSettings({ ...settings, visibility: { ...settings.visibility, showFooterSolutions: val } })}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* 1. HOME PAGE CONFIGURATION */}
            {(section === 'all' || section === 'home') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">🏠 Home Page Configuration</h3>

                    <div className="space-y-12">
                        {/* Hero Section */}
                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Hero Section</h4>
                            <div className="space-y-6 pl-4 border-l-2 border-neutral-800">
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

                        {/* Trust Bar */}
                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Trust Bar</h4>
                            <div className="pl-4 border-l-2 border-neutral-800 space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Trust Bar Text</label>
                                    <RichTextEditor
                                        content={settings.trustBarText}
                                        onChange={(html) => setSettings({ ...settings, trustBarText: html })}
                                        placeholder="e.g., Trusted by 50+ global developers"
                                        minHeight="80px"
                                    />
                                </div>

                                {/* Partner Logos Management */}
                                <div className="bg-neutral-800/50 p-4 rounded-xl border border-neutral-700">
                                    <label className="block text-sm font-bold text-white mb-4">Partner Logos</label>

                                    {/* List of Partners */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                        {settings.partners?.map((partner) => (
                                            <div key={partner.id} className="relative group bg-neutral-900 p-2 rounded-lg border border-neutral-800 flex flex-col items-center">
                                                <div className="h-16 w-full flex items-center justify-center mb-2">
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain" />
                                                </div>
                                                <span className="text-xs text-neutral-500 truncate w-full text-center">{partner.name}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const newPartners = settings.partners?.filter(p => p.id !== partner.id) || [];
                                                        setSettings({ ...settings, partners: newPartners });
                                                    }}
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Add New Partner */}
                                    <div className="border-t border-neutral-700 pt-4">
                                        <p className="text-xs font-bold text-primary-400 uppercase mb-2">Add New Partner</p>
                                        <div className="space-y-4">
                                            <ImageUploader
                                                currentImageUrl=""
                                                onImageUploaded={(url) => {
                                                    const name = prompt("Enter Partner Name:");
                                                    if (name && url) {
                                                        const newPartner = { id: Date.now().toString(), name, logo: url };
                                                        setSettings({ ...settings, partners: [...(settings.partners || []), newPartner] });
                                                    }
                                                }}
                                                folder="partners"
                                                label="Upload Logo (Click to Add)"
                                                sizeHint="Max 200KB, Transparent PNG recommended"
                                            />
                                            <p className="text-xs text-neutral-500">
                                                Tip: Upload a logo to check preview. You will be prompted for the partner name immediately after upload.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Services Overview */}
                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Services Overview Section</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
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

                        {/* About Summary */}
                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">About Summary Section</h4>
                            <div className="space-y-6 pl-4 border-l-2 border-neutral-800">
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

                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Features List (One per line)</label>
                                    <textarea
                                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500 min-h-[150px]"
                                        value={settings.homeFeatures?.join('\n') || ''}
                                        onChange={(e) => setSettings({ ...settings, homeFeatures: e.target.value.split('\n') })}
                                        placeholder="MENA-Native Expertise&#10;Integrated Pipelines..."
                                    />
                                    <p className="text-xs text-neutral-500 mt-2">These will appear as check-marked items on the homepage.</p>
                                </div>
                            </div>
                        </div>

                        {/* Process */}
                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">"How We Work" Section</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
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

                                {/* Dynamic Process Steps */}
                                <div className="pt-4">
                                    <label className="block text-sm font-bold text-white mb-4">Process Steps (Ordered)</label>
                                    <div className="space-y-4">
                                        {(settings.processSteps || []).map((step, index) => (
                                            <div key={index} className="bg-neutral-800 p-4 rounded-lg space-y-3 border border-neutral-700">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs font-bold text-neutral-400">Step {index + 1}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newSteps = user?.email ? settings.processSteps?.filter((_, i) => i !== index) : settings.processSteps;
                                                            setSettings({ ...settings, processSteps: newSteps || [] });
                                                        }}
                                                        className="text-red-500 hover:text-red-400 text-xs"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                                <input
                                                    className={inputClasses}
                                                    placeholder="Step Title (e.g. Discovery)"
                                                    value={step.title}
                                                    onChange={e => {
                                                        const newSteps = [...(settings.processSteps || [])];
                                                        newSteps[index] = { ...newSteps[index], title: e.target.value };
                                                        setSettings({ ...settings, processSteps: newSteps });
                                                    }}
                                                />
                                                <textarea
                                                    className={inputClasses}
                                                    placeholder="Step Description..."
                                                    rows={3}
                                                    value={step.description}
                                                    onChange={e => {
                                                        const newSteps = [...(settings.processSteps || [])];
                                                        newSteps[index] = { ...newSteps[index], description: e.target.value };
                                                        setSettings({ ...settings, processSteps: newSteps });
                                                    }}
                                                />
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => setSettings({ ...settings, processSteps: [...(settings.processSteps || []), { title: '', description: '' }] })}
                                            className="w-full py-2 border-2 border-dashed border-neutral-700 text-neutral-400 rounded-lg hover:border-primary-500 hover:text-primary-500 transition-colors font-bold"
                                        >
                                            + Add Process Step
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Preview */}
                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Portfolio Preview Section</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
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
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Global Bottom CTA</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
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
            )}

            {/* 2. ABOUT PAGE CONFIGURATION */}
            {(section === 'all' || section === 'about') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">ℹ️ About Page Configuration</h3>
                    <div className="space-y-6">
                        <ImageUploader
                            currentImageUrl={settings.aboutHeroImage}
                            onImageUploaded={(url) => setSettings({ ...settings, aboutHeroImage: url })}
                            folder="page-headers"
                            label="About Page Hero Image"
                            sizeHint="Recommended: 1920x600px, Max 1MB"
                        />

                        {/* Hero Text */}
                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Hero Text</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Main Headline</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutHeroTitle || ''}
                                        onChange={e => setSettings({ ...settings, aboutHeroTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Subtitle</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutHeroDescription || ''}
                                        onChange={e => setSettings({ ...settings, aboutHeroDescription: e.target.value })}
                                        placeholder="Introduction text..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Mission Section */}
                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Mission Statement</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutMissionTitle || ''}
                                        onChange={e => setSettings({ ...settings, aboutMissionTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Description</label>
                                    <RichTextEditor
                                        content={settings.aboutMissionDescription}
                                        onChange={(html) => setSettings({ ...settings, aboutMissionDescription: html })}
                                        placeholder="Our Mission..."
                                        minHeight="100px"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Support Publishers Section */}
                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Support Section</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutSupportTitle || ''}
                                        onChange={e => setSettings({ ...settings, aboutSupportTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Support Points</label>
                                    <div className="space-y-2">
                                        {settings.aboutSupportItems?.map((point, index) => (
                                            <div key={index} className="flex gap-2">
                                                <input
                                                    className={inputClasses}
                                                    value={point}
                                                    onChange={e => {
                                                        const newPoints = [...(settings.aboutSupportItems || [])];
                                                        newPoints[index] = e.target.value;
                                                        setSettings({ ...settings, aboutSupportItems: newPoints });
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const newPoints = settings.aboutSupportItems?.filter((_, i) => i !== index);
                                                        setSettings({ ...settings, aboutSupportItems: newPoints });
                                                    }}
                                                    className="p-3 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                                </button>
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => setSettings({ ...settings, aboutSupportItems: [...(settings.aboutSupportItems || []), ""] })}
                                            className="text-sm text-primary-400 font-bold hover:text-primary-300 flex items-center gap-1"
                                        >
                                            + Add Support Point
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Values Section */}
                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Our Values</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutValuesTitle || ''}
                                        onChange={e => setSettings({ ...settings, aboutValuesTitle: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-4">
                                    {settings.aboutValues?.map((val, index) => (
                                        <div key={index} className="bg-neutral-800 p-4 rounded-lg space-y-3 border border-neutral-700">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-bold text-neutral-400">Value #{index + 1}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const newValues = settings.aboutValues?.filter((_, i) => i !== index);
                                                        setSettings({ ...settings, aboutValues: newValues });
                                                    }}
                                                    className="text-red-500 hover:text-red-400 text-xs"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                            <input
                                                className={inputClasses}
                                                placeholder="Value Name (e.g., Quality)"
                                                value={val.name}
                                                onChange={e => {
                                                    const newValues = [...(settings.aboutValues || [])];
                                                    newValues[index] = { ...newValues[index], name: e.target.value };
                                                    setSettings({ ...settings, aboutValues: newValues });
                                                }}
                                            />
                                            <textarea
                                                className={inputClasses}
                                                placeholder="Value Description..."
                                                rows={2}
                                                value={val.desc}
                                                onChange={e => {
                                                    const newValues = [...(settings.aboutValues || [])];
                                                    newValues[index] = { ...newValues[index], desc: e.target.value };
                                                    setSettings({ ...settings, aboutValues: newValues });
                                                }}
                                            />
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setSettings({ ...settings, aboutValues: [...(settings.aboutValues || []), { name: "", desc: "" }] })}
                                        className="w-full py-2 border-2 border-dashed border-neutral-700 text-neutral-400 rounded-lg hover:border-primary-500 hover:text-primary-500 transition-colors font-bold"
                                    >
                                        + Add Value
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Partner Network Section */}
                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Partner Network CTA</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutPartnerTitle || ''}
                                        onChange={e => setSettings({ ...settings, aboutPartnerTitle: e.target.value })}
                                        placeholder="Join our partner network"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Subtitle</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.aboutPartnerSubtitle || ''}
                                        onChange={e => setSettings({ ...settings, aboutPartnerSubtitle: e.target.value })}
                                        placeholder="We help global publishers navigate the region with confidence."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-white mb-2">Button Text</label>
                                        <input
                                            className={inputClasses}
                                            value={settings.aboutPartnerBtnText || ''}
                                            onChange={e => setSettings({ ...settings, aboutPartnerBtnText: e.target.value })}
                                            placeholder="Contact Sales"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-white mb-2">Button Link</label>
                                        <input
                                            className={inputClasses}
                                            value={settings.aboutPartnerBtnLink || ''}
                                            onChange={e => setSettings({ ...settings, aboutPartnerBtnLink: e.target.value })}
                                            placeholder="/contact"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. SERVICES PAGE CONFIGURATION */}
            {(section === 'all' || section === 'services') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">🛠️ Services Page Configuration</h3>

                    <div className="space-y-8">
                        <ImageUploader
                            currentImageUrl={settings.servicesHeroImage}
                            onImageUploaded={(url) => setSettings({ ...settings, servicesHeroImage: url })}
                            folder="page-headers"
                            label="Services Page Hero Image"
                            sizeHint="Recommended: 1920x600px, Max 1MB"
                        />

                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Hero Content</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Page Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.servicesTitle || ''}
                                        onChange={e => setSettings({ ...settings, servicesTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Page Description</label>
                                    <RichTextEditor
                                        content={settings.servicesDescription}
                                        onChange={(html) => setSettings({ ...settings, servicesDescription: html })}
                                        placeholder="Services hero description..."
                                        minHeight="100px"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Engagement Models</h4>
                            <div className="pl-4 border-l-2 border-neutral-800 space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Section Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.engagementTitle || ''}
                                        onChange={e => setSettings({ ...settings, engagementTitle: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="block text-sm font-bold text-white mb-2">Models (Cards)</label>
                                    {settings.engagementModels?.map((model, index) => (
                                        <div key={index} className="bg-neutral-800 p-4 rounded-lg space-y-3 border border-neutral-700">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-bold text-neutral-400">Model #{index + 1}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const newModels = settings.engagementModels?.filter((_, i) => i !== index);
                                                        setSettings({ ...settings, engagementModels: newModels });
                                                    }}
                                                    className="text-red-500 hover:text-red-400 text-xs"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                            <input
                                                className={inputClasses}
                                                placeholder="Model Title (e.g., Retainer)"
                                                value={model.title}
                                                onChange={e => {
                                                    const newModels = [...(settings.engagementModels || [])];
                                                    newModels[index] = { ...newModels[index], title: e.target.value };
                                                    setSettings({ ...settings, engagementModels: newModels });
                                                }}
                                            />
                                            <textarea
                                                className={inputClasses}
                                                placeholder="Model Description..."
                                                rows={3}
                                                value={model.description}
                                                onChange={e => {
                                                    const newModels = [...(settings.engagementModels || [])];
                                                    newModels[index] = { ...newModels[index], description: e.target.value };
                                                    setSettings({ ...settings, engagementModels: newModels });
                                                }}
                                            />
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setSettings({ ...settings, engagementModels: [...(settings.engagementModels || []), { title: "", description: "" }] })}
                                        className="w-full py-2 border-2 border-dashed border-neutral-700 text-neutral-400 rounded-lg hover:border-primary-500 hover:text-primary-500 transition-colors font-bold"
                                    >
                                        + Add Engagement Model
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-neutral-800/50 rounded-xl border border-neutral-700">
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
                    </div>
                </div>
            )}

            {/* 4. PORTFOLIO PAGE CONFIGURATION */}
            {(section === 'all' || section === 'portfolio') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">📂 Portfolio Page Configuration</h3>
                    <div className="space-y-6">
                        <ImageUploader
                            currentImageUrl={settings.caseStudiesHeroImage}
                            onImageUploaded={(url) => setSettings({ ...settings, caseStudiesHeroImage: url })}
                            folder="page-headers"
                            label="Portfolio (Case Studies) Page Hero Image"
                            sizeHint="Recommended: 1920x600px, Max 1MB"
                        />

                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Header Content</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Page Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.portfolioTitle || ''}
                                        onChange={e => setSettings({ ...settings, portfolioTitle: e.target.value })}
                                        placeholder="e.g. Portfolio"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Description</label>
                                    <RichTextEditor
                                        content={settings.portfolioDescription}
                                        onChange={(html) => setSettings({ ...settings, portfolioDescription: html })}
                                        placeholder="Page description..."
                                        minHeight="100px"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 5. COMPANY PROFILE CONFIGURATION */}
            {(section === 'all' || section === 'company-profile') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">🏢 Company Profile Configuration</h3>
                    <div className="space-y-6">
                        {/* Hero Image Removed as per request */}
                        <div className="p-4 bg-neutral-800/30 rounded-lg border border-neutral-800">
                            <div className="mb-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Page Title</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.companyProfileTitle || ''}
                                        onChange={e => setSettings({ ...settings, companyProfileTitle: e.target.value })}
                                        placeholder="e.g. Company Profile"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Description</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.companyProfileDescription || ''}
                                        onChange={e => setSettings({ ...settings, companyProfileDescription: e.target.value })}
                                        placeholder="e.g. Download our profile below."
                                    />
                                </div>
                            </div>

                            <FileUploader
                                currentFileUrl={settings.companyProfilePdf}
                                onFileUploaded={(url) => setSettings({ ...settings, companyProfilePdf: url })}
                                folder="documents"
                                label="Company Profile Document (PDF)"
                                sizeHint="This file will be downloadable from the Company Profile page. Max 25MB."
                                accept=".pdf"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* 6. CONTACT PAGE CONFIGURATION */}
            {(section === 'all' || section === 'contact') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">📞 Contact Page Configuration</h3>

                    <div className="space-y-8">
                        <ImageUploader
                            currentImageUrl={settings.contactHeroImage}
                            onImageUploaded={(url) => setSettings({ ...settings, contactHeroImage: url })}
                            folder="page-headers"
                            label="Contact Page Hero Image"
                            sizeHint="Recommended: 1920x600px, Max 1MB"
                        />

                        <div>
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Page Content</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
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

                                <RichTextEditor
                                    content={settings.contactAddress}
                                    onChange={(html) => setSettings({ ...settings, contactAddress: html })}
                                    placeholder="Full physical address"
                                    minHeight="80px"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-white mb-2">Form Submit Button Text</label>
                                <input
                                    className={inputClasses}
                                    value={settings.contactFormSubmitText || ''}
                                    onChange={e => setSettings({ ...settings, contactFormSubmitText: e.target.value })}
                                    placeholder="e.g. Request A Proposal"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 7. CAREERS PAGE CONFIGURATION */}
            {(section === 'all' || section === 'careers') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">💼 Careers Page Configuration</h3>
                    <div className="space-y-6">
                        <ImageUploader
                            currentImageUrl={settings.careersHeroImage}
                            onImageUploaded={(url) => setSettings({ ...settings, careersHeroImage: url })}
                            folder="page-headers"
                            label="Careers Page Hero Image"
                            sizeHint="Recommended: 1920x600px, Max 1MB"
                        />
                        <div className="pt-6 border-t border-neutral-800">
                            <h4 className="text-lg font-bold text-primary-400 mb-4 uppercase tracking-wider">Hero Text</h4>
                            <div className="space-y-4 pl-4 border-l-2 border-neutral-800">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Main Headline</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.careersHeroTitle || ''}
                                        onChange={e => setSettings({ ...settings, careersHeroTitle: e.target.value })}
                                        placeholder="e.g. Join the Crew"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Description</label>
                                    <input
                                        className={inputClasses}
                                        value={settings.careersHeroDescription || ''}
                                        onChange={e => setSettings({ ...settings, careersHeroDescription: e.target.value })}
                                        placeholder="Page intro text..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 8. GLOBAL SETTINGS (Nav, Footer, Socials) */}
            {(section === 'all' || section === 'global') && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold mb-6 text-white border-b border-neutral-800 pb-4">🌍 Global Settings (Nav & Footer)</h3>

                    {/* Navigation CTA */}
                    <div className="mb-8 p-4 bg-neutral-800/50 rounded-xl border border-neutral-700">
                        <h4 className="text-sm font-bold text-primary-400 mb-4 uppercase tracking-wider">Navigation Menu Labels</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">Home</label>
                                <input className={inputClasses} value={settings.navLabelHome || 'Home'} onChange={e => setSettings({ ...settings, navLabelHome: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">About</label>
                                <input className={inputClasses} value={settings.navLabelAbout || 'About'} onChange={e => setSettings({ ...settings, navLabelAbout: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">Services</label>
                                <input className={inputClasses} value={settings.navLabelServices || 'Services'} onChange={e => setSettings({ ...settings, navLabelServices: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">Portfolio</label>
                                <input className={inputClasses} value={settings.navLabelPortfolio || 'Portfolio'} onChange={e => setSettings({ ...settings, navLabelPortfolio: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">Company Profile</label>
                                <input className={inputClasses} value={settings.navLabelCompanyProfile || 'Company Profile'} onChange={e => setSettings({ ...settings, navLabelCompanyProfile: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">Careers</label>
                                <input className={inputClasses} value={settings.navLabelCareers || 'Careers'} onChange={e => setSettings({ ...settings, navLabelCareers: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1">Contact</label>
                                <input className={inputClasses} value={settings.navLabelContact || 'Contact'} onChange={e => setSettings({ ...settings, navLabelContact: e.target.value })} />
                            </div>
                        </div>

                        <h4 className="text-sm font-bold text-primary-400 mb-4 uppercase tracking-wider">Navigation Button</h4>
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
            )}

            {/* Save Button */}
            <div className="mt-8">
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
