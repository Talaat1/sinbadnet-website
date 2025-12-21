import { LucideIcon, Globe, Megaphone, Users, CheckCircle } from 'lucide-react';

export interface ServiceDetail {
    slug: string;
    title: string;
    subtitle: string;
    heroImage?: string;
    focus: string;
    deliverables: string[];
    process: { title: string; desc: string }[];
    outcomes: string[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
    'localization-lqa': {
        slug: 'localization-lqa',
        title: 'Localization & LQA',
        subtitle: 'Native Arabic translation, transcreation, and linguistic quality assurance.',
        focus: 'We go beyond word-for-word translation to ensure your game resonates culturally with players in the Gulf and North Africa. Our Arabic-first approach handles the complexities of RTL layout, dialect nuances, and gaming terminology.',
        deliverables: [
            'In-Game UI/UX Localization',
            'Store Page & Marketing Copy',
            'Glossary & Style Guide Creation',
            'Linguistic QA (LQA) Reports',
            'Culturalization Consultation',
            'Audio Script Translation'
        ],
        process: [
            { title: 'Familiarization', desc: 'We play your game to understand context, tone, and constraints.' },
            { title: 'Glossary & Style Guide', desc: 'Defining key terms to ensure consistency across all updates.' },
            { title: 'Translation & Editing', desc: 'Native gamer-translators work on the text, followed by senior editors.' },
            { title: 'LQA & Implementation', desc: 'We test the localized build to catch text overflows, RTL issues, and context errors.' }
        ],
        outcomes: [
            'Higher player retention due to natural-sounding dialogue.',
            'Reduced risk of cultural store bans or backlash.',
            'Consistent brand voice across all MENA channels.'
        ]
    },
    'marketing': {
        slug: 'marketing',
        title: 'Marketing & UA',
        subtitle: 'Scale your user base with data-driven campaigns and top-tier influencers.',
        focus: 'The MENA market is driven by social proof and community. We combine performance marketing with high-impact influencer activations to drive low-CPI installs and high-LTV players.',
        deliverables: [
            'Influencer Marketing (YouTube/Twitch/TikTok)',
            'Creative Asset Production (Video/Static)',
            'App Store Optimization (ASO)',
            'Paid Social Campaign Management',
            'PR & Media Relations',
            'Launch Events'
        ],
        process: [
            { title: 'market Analysis', desc: 'Identifying your target audience and the most effective channels in KSA/UAE.' },
            { title: 'Creative Strategy', desc: 'Producing ad creatives that actually convert in the region.' },
            { title: 'Campaign Launch', desc: 'Rolling out UA and influencer campaigns simultaneously for maximum noise.' },
            { title: 'Optimization', desc: 'Daily bid adjustments and creative rotation based on ROAS.' }
        ],
        outcomes: [
            'Lower CPI through localized creatives.',
            'Viral organic uplift from influencer campaigns.',
            'Top charts visibility in key regions.'
        ]
    },
    'community-management': {
        slug: 'community-management',
        title: 'Community Management',
        subtitle: 'Build loyal, active communities that drive long-term retention.',
        focus: 'Arab gamers are hyper-social. We build and manage safe, active spaces on Discord and social media where players can connect, compete, and provide feedback.',
        deliverables: [
            'Discord Server Setup & Management',
            '24/7 Moderation & Bot Setup',
            'Community Event Planning',
            'Social Media Content Calender',
            'Crisis Management',
            'Sentiment Analysis Reports'
        ],
        process: [
            { title: 'Setup', desc: 'Structuring your Discord and social channels for scale and engagement.' },
            { title: 'Engagement', desc: 'Daily interaction, polls, and mini-events to keep the server alive.' },
            { title: 'Moderation', desc: 'Keeping the community safe and toxic-free with native moderators.' },
            { title: 'Reporting', desc: 'Weekly sentiment analysis to help devs understand what players want.' }
        ],
        outcomes: [
            'Increased Day-30 retention.',
            'Direct feedback loop from core players.',
            'Reduced toxicity and churn.'
        ]
    },
    'qa': {
        slug: 'qa',
        title: 'Functional QA',
        subtitle: 'Rigorous testing to ensure a bug-free launch on MENA-specific devices.',
        focus: 'Fragmentation in the Android market can kill your launch. We test on the most popular devices in the region to ensure your game runs smoothly for everyone, from high-end to low-spec phones.',
        deliverables: [
            'Functional & Regression Testing',
            'Device Compatibility Matrix',
            'Structured Bug Reports (Jira/Trello)',
            'Network & Latency Testing',
            'Payment Gateway Verification'
        ],
        process: [
            { title: 'Test Plan', desc: 'Creating a comprehensive test suite covering all features.' },
            { title: 'Execution', desc: 'Manual and automated testing passes on real devices.' },
            { title: 'Reporting', desc: 'Detailed bug reports with logs, screenshots, and reproduction steps.' },
            { title: 'Regression', desc: 'Verifying fixes and ensuring no new issues were introduced.' }
        ],
        outcomes: [
            'Higher store ratings due to fewer crashes.',
            'Broader device support increasing total addressable market.',
            'Faster development cycles with reliable QA support.'
        ]
    }
};
