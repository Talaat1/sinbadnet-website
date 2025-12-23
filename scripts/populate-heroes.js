const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize Admin SDK
const serviceAccountPath = path.join(process.cwd(), 'service-account.json');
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

async function populateHeroes() {
    try {
        console.log('🔄 Updating site settings with hero images...');

        const settingsRef = db.collection('settings').doc('site-settings');
        const doc = await settingsRef.get();

        const updates = {};
        const commonHeroImage = '/images/hero-contact.png'; // Using the map image for all for now

        const fields = [
            'careersHeroImage',
            'contactHeroImage',
            'aboutHeroImage',
            'servicesHeroImage',
            'caseStudiesHeroImage',
            'companyProfileHeroImage'
        ];

        if (!doc.exists) {
            console.log('📝 Settings doc does not exist, creating with defaults...');
            fields.forEach(field => {
                updates[field] = commonHeroImage;
            });
        } else {
            const data = doc.data();
            fields.forEach(field => {
                // Only update if missing or empty
                if (!data[field]) {
                    console.log(`+ Adding ${field}`);
                    updates[field] = commonHeroImage;
                }
            });
        }

        if (Object.keys(updates).length > 0) {
            await settingsRef.set(updates, { merge: true });
            console.log('✅ Successfully populated hero images!');
        } else {
            console.log('✨ All hero images are already set.');
        }

    } catch (error) {
        console.error('❌ Error updating settings:', error);
    }
}

populateHeroes();
