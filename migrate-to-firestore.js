// Final Migration script to copy RICH content to Firestore
const admin = require('firebase-admin');

// Initialize Firebase Admin
let serviceAccount;
try {
    serviceAccount = require('./firebase-service-account.json');
} catch (e) {
    console.error('❌ Error: firebase-service-account.json not found. Please download it from Firebase Console.');
    process.exit(1);
}

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Rich service details
const richServices = [
    {
        slug: 'localization-lqa',
        title: 'Localization & LQA',
        shortDescription: 'Arabic-first localization and cultural adaptation for the rigorous MENA market.',
        subtitle: 'Native Arabic translation, transcreation, and linguistic quality assurance.',
        icon: 'Globe',
        focus: 'We go beyond word-for-word translation to ensure your game resonates culturally with players in the Gulf and North Africa. Our Arabic-first approach handles the complexities of RTL layout, dialect nuances, and gaming terminology.',
        bullets: [
            'Native Arabic translation & transcreation',
            'In-game Linguistic QA (LQA)',
            'Cultural adaptation & sensitivity checks',
        ],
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
    {
        slug: 'marketing',
        title: 'Marketing & UA',
        shortDescription: 'Performance-driven user acquisition and influencer campaigns that scale.',
        subtitle: 'Scale your user base with data-driven campaigns and top-tier influencers.',
        icon: 'Megaphone',
        focus: 'The MENA market is driven by social proof and community. We combine performance marketing with high-impact influencer activations to drive low-CPI installs and high-LTV players.',
        bullets: [
            'Influencer marketing (YouTuber/Streamer)',
            'Creative asset production',
            'App Store Optimization (ASO)',
        ],
        deliverables: [
            'Influencer Marketing (YouTube/Twitch/TikTok)',
            'Creative Asset Production (Video/Static)',
            'App Store Optimization (ASO)',
            'Paid Social Campaign Management',
            'PR & Media Relations',
            'Launch Events'
        ],
        process: [
            { title: 'Market Analysis', desc: 'Identifying your target audience and the most effective channels in KSA/UAE.' },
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
    {
        slug: 'community-management',
        title: 'Community Management',
        shortDescription: 'Building and moderating active player communities on Discord and social channels.',
        subtitle: 'Build loyal, active communities that drive long-term retention.',
        icon: 'Users',
        focus: 'Arab gamers are hyper-social. We build and manage safe, active spaces on Discord and social media where players can connect, compete, and provide feedback.',
        bullets: [
            '24/7 Moderation & Support',
            'Discord server setup & scaling',
            'Crisis management & sentiment analysis',
        ],
        deliverables: [
            'Discord Server Setup & Management',
            '24/7 Moderation & Bot Setup',
            'Community Event Planning',
            'Social Media Content Calendar',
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
    {
        slug: 'qa',
        title: 'Functional QA',
        shortDescription: 'Comprehensive functional testing to ensure bug-free launches on all devices.',
        subtitle: 'Rigorous testing to ensure a bug-free launch on MENA-specific devices.',
        icon: 'CheckCircle',
        focus: 'Fragmentation in the Android market can kill your launch. We test on the most popular devices in the region to ensure your game runs smoothly for everyone, from high-end to low-spec phones.',
        bullets: [
            'Functional & Regression testing',
            'Device compatibility matrix',
            'Structured bug reporting',
        ],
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
];

async function migrateData() {
    try {
        console.log('🚀 Starting RICH migration to Firestore...\n');

        // Delete existing services first to avoid duplicates
        console.log('🗑️ Cleaning up existing services...');
        const existingServices = await db.collection('services').get();
        for (const doc of existingServices.docs) {
            await doc.ref.delete();
        }

        // Migrate Rich Services
        console.log('📦 Migrating rich services...');
        for (const service of richServices) {
            await db.collection('services').add({
                ...service,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
                updatedAt: admin.firestore.FieldValue.serverTimestamp()
            });
            console.log(`  ✅ Added: ${service.title}`);
        }

        console.log('\n🎉 Rich migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

migrateData();
