import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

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
    homeFeatures?: string[];

    // About Page Specifics
    aboutMissionTitle: string;
    aboutMissionDescription: string;
    aboutSupportTitle: string;
    aboutSupportItems: string[];
    aboutValuesTitle: string;
    aboutValues: { name: string; desc: string }[];
    aboutHeroTitle: string;
    aboutHeroDescription: string;
    aboutPartnerTitle?: string;
    aboutPartnerSubtitle?: string;
    aboutPartnerBtnText?: string;
    aboutPartnerBtnLink?: string;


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
    contactFormSubmitText: string; // [NEW]

    // Home Page Services Section
    homeServicesTitle: string;
    homeServicesSubtitle: string;

    // Services Page
    servicesTitle: string;
    servicesDescription: string;
    engagementTitle: string;
    engagementModels: { title: string; description: string }[];
    servicesCtaTitle: string;
    servicesCtaSubtitle: string;
    servicesCtaBtnText: string;

    // Case Studies Page
    caseStudiesCtaTitle?: string;
    caseStudiesCtaSubtitle?: string;
    caseStudiesCtaBtnText?: string;

    // Process Section (How We Work)
    processTitle: string;
    processSubtitle: string;
    processSteps: { title: string; description: string }[];

    // Portfolio Section
    portfolioTitle: string;
    portfolioDescription: string;

    // Global CTA Section
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBtnText: string;
    ctaBtnLink: string;

    // Navigation
    navCtaText: string;
    navCtaLink: string;

    // Trust Bar
    trustBarText: string;
    partners?: { id: string; name: string; logo: string }[];

    // Page Hero Images
    careersHeroImage?: string;
    contactHeroImage?: string;
    aboutHeroImage?: string;
    servicesHeroImage?: string;
    caseStudiesHeroImage?: string;
    companyProfileHeroImage?: string;
    companyProfilePdf?: string;

    // Careers Page Specifics
    careersHeroTitle: string;
    careersHeroDescription: string;

    // Navigation Labels
    navLabelHome: string;       // [NEW]
    navLabelAbout: string;      // [NEW]
    navLabelServices: string;   // [NEW]
    navLabelPortfolio: string;  // [NEW]
    navLabelCompanyProfile: string; // [NEW]
    navLabelCareers: string;    // [NEW]
    navLabelContact: string;    // [NEW]

    // Company Profile Page Specifics
    companyProfileTitle: string; // [NEW]
    companyProfileDescription: string; // [NEW]

    // Meta
    updatedAt?: any;

    // Section Visibility
    visibility?: {
        // Home Sections
        showHero?: boolean;
        showTrustBar?: boolean;
        showServices?: boolean;
        showAbout?: boolean;
        showProcess?: boolean;
        showPortfolio?: boolean;
        showCta?: boolean;
        // Navigation / Pages
        showNavHome?: boolean;
        showNavAbout?: boolean;
        showNavServices?: boolean;
        showNavPortfolio?: boolean;
        showNavCompanyProfile?: boolean;
        showNavCareers?: boolean;
        showNavContact?: boolean;
        // Footer Sections
        showFooterSolutions?: boolean;
    };
}

const SETTINGS_DOC_ID = 'site-settings';

// Get site settings (CLIENT-SIDE - for admin panel and client components)
export async function getSiteSettings(): Promise<SiteSettings | null> {
    try {
        const docRef = doc(db, 'settings', SETTINGS_DOC_ID);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            // Merge defaults with fetched data to ensure new fields are populated
            return { ...getDefaultSettings(), ...docSnap.data() } as SiteSettings;
        }

        // Return defaults if not found
        return getDefaultSettings();
    } catch (error) {
        console.error('Error fetching site settings:', error);
        return getDefaultSettings();
    }
}

// Update site settings
export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<void> {
    try {
        const docRef = doc(db, 'settings', SETTINGS_DOC_ID);
        await setDoc(docRef, {
            ...settings,
            updatedAt: new Date()
        }, { merge: true });
    } catch (error) {
        console.error('Error updating site settings:', error);
        throw error;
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
        homeFeatures: [
            "MENA-Native Expertise",
            "Integrated Pipelines",
            "Scalable Teams",
            "Reliable Reporting",
            "Shipping Mindset",
            "Live-Ops Support"
        ],

        // About Page Specifics
        aboutMissionTitle: 'Our Mission',
        aboutMissionDescription: 'To empower game developers to unlock the full potential of the Arabic-speaking world through authentic, high-quality, and data-driven publishing services.<br><br>We believe that MENA players deserve games that feel native, not translated. We strive to raise the bar for localization and community engagement in the region.',
        aboutSupportTitle: 'How We Support Publishers',
        aboutSupportItems: [
            'Time-zone aligned support for EU and fast overlap with US studios.',
            'Strict NDA compliance and secure data handling protocols.',
            'Teams led by senior industry veterans, not juniors.'
        ],
        aboutValuesTitle: 'Our Values',
        aboutValues: [
            { name: 'Quality', desc: 'We don’t just translate; we culturalize. Every asset typically goes through 3 layers of review.' },
            { name: 'Speed', desc: 'Live-ops moves fast. We match your sprint cadence and deliver on time, every time.' },
            { name: 'Ownership', desc: 'We treat your game like our own. If we see an issue, we flag it, even if it’s outside our scope.' },
            { name: 'Reliability', desc: 'No ghosting. No excuses. Consistent communication and reporting you can trust.' }
        ],
        aboutHeroTitle: 'Building Bridges to MENA Gamers',
        aboutHeroDescription: 'Sinbadnet was founded to solve a simple problem: Global publishers wanted to enter the Middle East, but lacked the local expertise to do it right.',
        aboutPartnerTitle: 'Join our partner network',
        aboutPartnerSubtitle: 'We help global publishers navigate the region with confidence.',
        aboutPartnerBtnText: 'Contact Sales',
        aboutPartnerBtnLink: '/contact',

        footerTagline: 'Your trusted partner for game publishing in the MENA region.',
        footerEmail: 'contact@sinbadnet.com',
        footerPhone: '+971 XX XXX XXXX',
        footerLinkedIn: '',
        footerTwitter: '',

        contactTitle: "Let's Launch Your Game",
        contactDescription: "Tell us about your project. We'll build a custom proposal for your MENA strategy.",
        contactAddress: 'Dubai Media City, Building 2, Dubai, UAE',
        contactFormSubmitText: 'Request A Proposal',

        // Home Page Services Section
        homeServicesTitle: 'Everything you need to launch in MENA',
        homeServicesSubtitle: "End-to-end publishing support tailored for the region's unique cultural landscape.",

        // Services Page
        servicesTitle: 'Our Services',
        servicesDescription: 'We provide a full-stack publishing support system. Choose individual services to plug into your pipeline, or partner with us for a full go-to-market strategy.',
        engagementTitle: 'Engagement Models',
        engagementModels: [
            { title: 'Project-Based', description: 'Best for LQA passes, asset production, or specific launch campaigns. Defined scope and deliverables.' },
            { title: 'Retainer', description: 'Ideal for Community Management and ongoing Live-Ops marketing. Monthly dedicated hours.' },
            { title: 'Embedded Team', description: 'We build a dedicated remote team that integrates directly into your Slack and workflows.' }
        ],
        servicesCtaTitle: "Let's build the right plan for you.",
        servicesCtaSubtitle: "Whether you're launching, expanding, or optimizing, we adapt our solutions to align with your budget, timeline, and infrastructure.",
        servicesCtaBtnText: 'Get Your Custom Plan',

        // Process Section
        processTitle: 'How We Work',
        processSubtitle: 'A seamless extension of your publishing team.',
        processSteps: [
            { title: 'Discovery & Scope', description: 'We audit your game or campaign needs, define MENA-specific KPIs, and build a tailored roadmap.' },
            { title: 'Team Setup', description: 'We assign a dedicated project manager and assemble a team of native specialists (translators, influencers, mods).' },
            { title: 'Execution & QA', description: 'Whether it’s rolling out LQA passes or launching ad campaigns, we execute with speed and rigorous quality checks.' },
            { title: 'Reporting & Optimization', description: 'Weekly publisher-grade reporting with transparent data. We iterate based on real performance metrics.' }
        ],

        // Portfolio Section
        portfolioTitle: 'Success Stories',
        portfolioDescription: 'Real results for global publishers entering and scaling in MENA.',

        // CTA Section
        ctaTitle: 'Launching or scaling in MENA? Let’s talk.',
        ctaSubtitle: 'We help global publishers navigate the region with confidence.',
        ctaBtnText: 'Request a Proposal',
        ctaBtnLink: '/contact',

        // Navigation
        navCtaText: 'Request a Proposal',
        navCtaLink: '/contact',
        navLabelHome: 'Home',
        navLabelAbout: 'About',
        navLabelServices: 'Services',
        navLabelPortfolio: 'Portfolio',
        navLabelCompanyProfile: 'Company Profile',
        navLabelCareers: 'Careers',
        navLabelContact: 'Contact',

        trustBarText: 'Trusted by leading game publishers worldwide',
        partners: [],

        careersHeroImage: '/images/hero-careers.png',
        careersHeroTitle: 'Join the Crew',
        careersHeroDescription: 'We are a team of gamers, localization experts, and community builders passionate about bringing the best games to the MENA region.',

        contactHeroImage: '/images/hero-contact.png',
        aboutHeroImage: '/images/hero-about.png',
        servicesHeroImage: '/images/hero-services.png',
        caseStudiesHeroImage: '/images/hero-case-studies.png',
        companyProfileHeroImage: '/images/hero-company-profile.png',
        companyProfilePdf: '',
        companyProfileTitle: 'Company Profile',
        companyProfileDescription: 'You can download our complete company profile directly below.',

        // Case Studies CTA
        caseStudiesCtaTitle: "Ready to make an impact?",
        caseStudiesCtaSubtitle: "Join our list of successful partners in the MENA region.",
        caseStudiesCtaBtnText: "Start Your Project",

        visibility: {
            showHero: true,
            showTrustBar: true,
            showServices: true,
            showAbout: true,
            showProcess: true,
            showPortfolio: true,
            showCta: true,
            showNavHome: true,
            showNavAbout: true,
            showNavServices: true,
            showNavPortfolio: true,
            showNavCompanyProfile: true,
            showNavCareers: true,
            showNavContact: true,
            showFooterSolutions: true,
        },
    };
}
