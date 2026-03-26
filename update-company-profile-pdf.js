// One-time script to update the Company Profile PDF path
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

async function updateCompanyProfilePdf() {
    try {
        console.log('🚀 Updating Company Profile PDF path...\n');

        await db.collection('settings').doc('site-settings').set({
            companyProfilePdf: '/[SBN]_MENA_Gaming_Voyage_to_Success_2026_v2_Updated.pdf',
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

        console.log('✅ Company Profile PDF path updated successfully!');
        console.log('   Set to: /SBN_Company_Profile_2026.pdf\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Failed to update:', error);
        process.exit(1);
    }
}

updateCompanyProfilePdf();
