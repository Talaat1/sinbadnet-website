import * as admin from 'firebase-admin';

// Initialize Firebase Admin
// This check prevents multiple initializations in hot-reload
if (!admin.apps.length) {
    const privateKey = process.env.FIREBASE_PRIVATE_KEY;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const projectId = process.env.FIREBASE_PROJECT_ID;

    if (privateKey && clientEmail && projectId) {
        try {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId,
                    clientEmail,
                    // Handle both escaped newlines (often in Vercel env vars) and literal newlines
                    privateKey: privateKey.replace(/\\n/g, '\n'),
                })
            });
            console.log('Firebase Admin initialized via Environment Variables');
        } catch (error) {
            console.error('Firebase Admin initialization failed using Env Vars:', error);
            // In production, we must throw to avoid silent failures leading to 'no app' errors later
            if (process.env.NODE_ENV === 'production') {
                throw error;
            }
        }
    } else {
        // Fallback to local file (Development only)
        try {
            // Check if file exists roughly (require will throw if not) or just try requiring
            // We use require to avoid TS restrictions on JSON imports
            const serviceAccount = require('../../firebase-service-account.json');

            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
            console.log('Firebase Admin initialized via Local File');
        } catch (error) {
            console.error('Firebase Admin initialization failed. Missing Env Vars and missing local file.');
            // This will likely cause a crash downstream, but logging it clearly helps.
        }
    }
}

// Export auth/firestore only if app is initialized (or let it throw if not)
export const adminDb = admin.firestore();
