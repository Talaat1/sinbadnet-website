import * as admin from 'firebase-admin';

// Initialize Firebase Admin
// This check prevents multiple initializations in hot-reload
// Initialize Firebase Admin
// This check prevents multiple initializations in hot-reload
if (!admin.apps.length) {
    try {
        if (process.env.FIREBASE_PRIVATE_KEY) {
            // Production/Environment Variable Initialization (Preferred for Vercel)
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
                })
            });
            console.log('Firebase Admin initialized via Environment Variables');
        } else {
            // Local Development Fallback
            // Assuming the json is in the project root found at ../../
            // We use require to avoid TS restrictions on JSON imports
            const serviceAccount = require('../../firebase-service-account.json');

            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
            console.log('Firebase Admin initialized via Local File');
        }
    } catch (error) {
        console.error('Firebase Admin initialization failed:', error);
    }
}

export const adminDb = admin.firestore();
