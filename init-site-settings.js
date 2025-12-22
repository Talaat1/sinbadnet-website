// One-time script to initialize site settings in Firestore
const admin = require('firebase-admin');

// Initialize Firebase Admin
let serviceAccount;
try {
    serviceAccount = require('./firebase-service-account.json');
} catch (e) {
    console.error('❌ Error: firebase-service-account.json not found.');
    console.error('Please download it from Firebase Console.');
    process.exit(1);
}

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function initializeSiteSettings() {
    try {
        console.log('🚀 Initializing site settings...\n');

        const settings = {
            // Hero Section
            heroTitle: 'We help game publishers win in MENA.',
            heroSubtitle: 'Your boots on the ground for Arabic localization, influencer marketing, community management, and QA. We bridge the gap between global games and Arab players.',
            heroCtaPrimary: 'Request a Proposal',
            heroCtaSecondary: 'View Case Studies',
            heroBackgroundImage: '/hero-bg.png',

            // About Section
            aboutTitle: 'Built for Publishers, Not Just Projects',
            aboutDescription: 'We understand the live-ops cadence. Our teams are integrated into your pipeline, providing reliable outputs and distinct cultural expertise that generic agencies lack.',

            // Footer
            footerTagline: 'Your trusted partner for game publishing in the MENA region.',
            footerEmail: 'contact@sinbadnet.com',
            footerPhone: '+971 XX XXX XXXX',
            footerLinkedIn: '',
            footerTwitter: '',

            // Trust Bar
            trustBarText: 'Trusted by leading game publishers worldwide',

            // Meta
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };

        await db.collection('settings').doc('site-settings').set(settings);

        console.log('✅ Site settings initialized successfully!');
        console.log('\nYou can now edit these in the Admin Panel → Site Settings tab.\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Failed to initialize settings:', error);
        process.exit(1);
    }
}

initializeSiteSettings();
