const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize Admin SDK
const serviceAccountPath = path.join(process.cwd(), 'firebase-service-account.json');
if (!fs.existsSync(serviceAccountPath)) {
    console.error('❌ Service account key not found at:', serviceAccountPath);
    process.exit(1);
}

const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const db = admin.firestore();

async function updateHeores() {
    try {
        console.log('🔄 Updating hero images to specific placeholders...');

        const settingsRef = db.collection('settings').doc('site-settings');

        const updates = {
            careersHeroImage: '/images/hero-careers.png',
            contactHeroImage: '/images/hero-contact.png',
            aboutHeroImage: '/images/hero-about.png',
            servicesHeroImage: '/images/hero-services.png',
            caseStudiesHeroImage: '/images/hero-case-studies.png',
            companyProfileHeroImage: '/images/hero-company-profile.png'
        };

        await settingsRef.set(updates, { merge: true });
        console.log('✅ Successfully updated hero images to specific files!');

    } catch (error) {
        console.error('❌ Error updating settings:', error);
    }
}

updateHeores();
