// Add admin user to Firestore
// Usage: node scripts/add-admin.js [email]
// Example: node scripts/add-admin.js admin@example.com

const admin = require('firebase-admin');

// Initialize if not already done
if (!admin.apps.length) {
    const serviceAccount = require('../firebase-service-account.json');
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

// Get email from command line argument
const adminEmail = process.argv[2];

if (!adminEmail || !adminEmail.includes('@')) {
    console.error('❌ Usage: node scripts/add-admin.js [email]');
    console.error('❌ Example: node scripts/add-admin.js admin@example.com');
    process.exit(1);
}

async function addAdmin() {
    try {
        const db = admin.firestore();

        // Check if user exists in Firebase Auth
        try {
            const user = await admin.auth().getUserByEmail(adminEmail);
            console.log('✓ User found in Firebase Auth');
            console.log('  Email:', user.email);
            console.log('  UID:', user.uid);
            console.log('  Email verified:', user.emailVerified);
        } catch (authError) {
            console.warn('⚠️  User not found in Firebase Auth');
            console.warn('   They will need to sign up first');
        }

        // Add to admins collection
        await db.collection('admins').doc(adminEmail).set({
            email: adminEmail,
            addedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        console.log('\n✅ Successfully added admin:', adminEmail);
        console.log('   They can now access the admin panel at /admin');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

addAdmin();
