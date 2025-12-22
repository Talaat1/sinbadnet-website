import * as admin from 'firebase-admin';

// Initialize Firebase Admin
// This check prevents multiple initializations in hot-reload
if (!admin.apps.length) {
    try {
        // Assuming the json is in the project root found at ../../
        // We use require to avoid TS restrictions on JSON imports if not fully configured
        // and to ensure it remains server-side.
        const serviceAccount = require('../../firebase-service-account.json');

        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        console.log('Firebase Admin initialized successfully');
    } catch (error) {
        console.error('Firebase Admin initialization failed:', error);
    }
}

export const adminDb = admin.firestore();
