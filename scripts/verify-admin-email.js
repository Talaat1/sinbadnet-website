// Run this script once to verify the admin email
// Usage: node scripts/verify-admin-email.js

const admin = require('firebase-admin');

// Initialize if not already done
if (!admin.apps.length) {
    const serviceAccount = require('../firebase-service-account.json');
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const adminEmail = 'mat@sinbadnet.com';

async function verifyAdminEmail() {
    try {
        // Get user by email
        const user = await admin.auth().getUserByEmail(adminEmail);

        console.log('Current user status:');
        console.log('- Email:', user.email);
        console.log('- Email verified:', user.emailVerified);
        console.log('- UID:', user.uid);

        if (!user.emailVerified) {
            // Update user to mark email as verified
            await admin.auth().updateUser(user.uid, {
                emailVerified: true
            });
            console.log('\n✅ Email successfully verified!');
        } else {
            console.log('\n✅ Email already verified!');
        }

        // Verify the update
        const updatedUser = await admin.auth().getUserByEmail(adminEmail);
        console.log('\nUpdated status:');
        console.log('- Email verified:', updatedUser.emailVerified);

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

verifyAdminEmail();
