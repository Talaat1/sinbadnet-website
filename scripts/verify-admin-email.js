// Run this script to verify any admin email
// Usage: node scripts/verify-admin-email.js [email]
// Example: node scripts/verify-admin-email.js admin@example.com

const admin = require('firebase-admin');

// Initialize if not already done
if (!admin.apps.length) {
    const serviceAccount = require('../firebase-service-account.json');
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

// Get email from command line argument, or use default
const adminEmail = process.argv[2] || 'mat@sinbadnet.com';

if (!adminEmail.includes('@')) {
    console.error('❌ Invalid email address provided');
    process.exit(1);
}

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
