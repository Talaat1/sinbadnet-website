import { adminDb } from './admin';

// Site Settings Interface
export interface SiteSettings {
    // Hero Section
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroBackgroundImage: string;

    // About Section
    aboutTitle: string;
    aboutDescription: string;

    // Footer
    footerTagline: string;
    footerEmail: string;
    footerPhone: string;
    footerLinkedIn?: string;
    footerTwitter?: string;

    // Contact Page
    contactTitle: string;
    contactDescription: string;
    contactAddress: string;

    // Trust Bar
    trustBarText: string;

    // Page Hero Images
    careersHeroImage?: string;
    contactHeroImage?: string;
    aboutHeroImage?: string;
    servicesHeroImage?: string;
    caseStudiesHeroImage?: string;
    companyProfileHeroImage?: string;

    // Meta
    updatedAt?: any;
}

const SETTINGS_DOC_ID = 'site-settings';

// Get site settings (SERVER-SIDE ONLY - uses Admin SDK)
export async function getSiteSettingsServer(): Promise<SiteSettings> {
    try {
        const docRef = adminDb.collection('settings').doc(SETTINGS_DOC_ID);
        const docSnap = await docRef.get();

        if (docSnap.exists) {
            // Merge defaults with fetched data to ensure new fields are populated
            return { ...getDefaultSettings(), ...docSnap.data() } as SiteSettings;
        }

        // Return defaults if not found
        return getDefaultSettings();
    } catch (error) {
        console.error('Error fetching site settings (server):', error);
        return getDefaultSettings();
    }
}

// Default settings
export function getDefaultSettings(): SiteSettings {
    return {
        heroTitle: 'We help game publishers win in MENA.',
        heroSubtitle: 'Your boots on the ground for Arabic localization, influencer marketing, community management, and QA. We bridge the gap between global games and Arab players.',
        heroCtaPrimary: 'Request a Proposal',
        heroCtaSecondary: 'View Case Studies',
        heroBackgroundImage: '/hero-bg.png',

        aboutTitle: 'Built for Publishers, Not Just Projects',
        aboutDescription: 'We understand the live-ops cadence. Our teams are integrated into your pipeline, providing reliable outputs and distinct cultural expertise that generic agencies lack.',

        footerTagline: 'Your trusted partner for game publishing in the MENA region.',
        footerEmail: 'contact@sinbadnet.com',
        footerPhone: '+971 XX XXX XXXX',
        footerLinkedIn: '',
        footerTwitter: '',

        contactTitle: "Let's Launch Your Game",
        contactDescription: "Tell us about your project. We'll build a custom proposal for your MENA strategy.",
        contactAddress: 'Dubai Media City, Building 2, Dubai, UAE',

        trustBarText: 'Trusted by leading game publishers worldwide',

        careersHeroImage: '/images/hero-careers.png',
        contactHeroImage: '/images/hero-contact.png',
        aboutHeroImage: '/images/hero-about.png',
        servicesHeroImage: '/images/hero-services.png',
        caseStudiesHeroImage: '/images/hero-case-studies.png',
        companyProfileHeroImage: '/images/hero-company-profile.png',
    };
}
