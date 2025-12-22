import * as admin from 'firebase-admin';

// Initialize Firebase Admin
// This check prevents multiple initializations in hot-reload
if (!admin.apps.length) {
    // Debug: Log all env var keys to diagnose Vercel issue
    console.log('=== Environment Debug ===');
    console.log('NODE_ENV:', process.env.NODE_ENV);
    console.log('All env keys:', Object.keys(process.env).filter(k => k.includes('FIREBASE')).join(', '));

    const privateKey = process.env.FIREBASE_PRIVATE_KEY;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const projectId = process.env.FIREBASE_PROJECT_ID;

    console.log('Firebase vars present:', {
        hasPrivateKey: !!privateKey,
        hasClientEmail: !!clientEmail,
        hasProjectId: !!projectId
    });

    // Trigger new build to pick up Env Vars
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
                throw error; // Fail hard in prod if keys are bad
            }
        }
    } else {
        // Fallback to local file (Development only)
        // Wrapped in check to help tree-shaking/dead code elimination
        if (process.env.NODE_ENV !== 'production') {
            try {
                console.log('Attempting to load local service account...');
                // We use a variable to prevent Webpack from trying to bundle this file statically
                // which causes "Module not found" on Vercel where the file doesn't exist.
                const keyPath = '../../firebase-service-account.json';
                const serviceAccount = require(`${keyPath}`);

                admin.initializeApp({
                    credential: admin.credential.cert(serviceAccount)
                });
                console.log('Firebase Admin initialized via Local File');
            } catch (error) {
                console.warn('Firebase Admin: Local file not found or invalid. Ensure you have env vars set or the file exists locally.');
            }
        } else {
            console.error('Firebase Admin: Missing Environment Variables in Production!');
            if (!process.env.FIREBASE_PRIVATE_KEY) console.error(' -> Missing: FIREBASE_PRIVATE_KEY');
            if (!process.env.FIREBASE_CLIENT_EMAIL) console.error(' -> Missing: FIREBASE_CLIENT_EMAIL');
            if (!process.env.FIREBASE_PROJECT_ID) console.error(' -> Missing: FIREBASE_PROJECT_ID');
        }
    }
}

// Export auth/firestore only if app is initialized (or let it throw if not)
export const adminDb = admin.firestore();
