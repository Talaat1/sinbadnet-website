import * as admin from 'firebase-admin';

let isInitialized = false;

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
            isInitialized = true;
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
                const path = require('path');
                const fs = require('fs');
                const keyPath = path.join(process.cwd(), 'firebase-service-account.json');

                // Check if file exists
                if (!fs.existsSync(keyPath)) {
                    throw new Error(`Service account file not found at: ${keyPath}`);
                }

                // Read and parse the JSON file
                const fileContents = fs.readFileSync(keyPath, 'utf8');
                const serviceAccount = JSON.parse(fileContents);

                admin.initializeApp({
                    credential: admin.credential.cert(serviceAccount)
                });
                isInitialized = true;
                console.log('Firebase Admin initialized via Local File');
            } catch (error) {
                console.error('Firebase Admin: Local file initialization failed:', error);
                console.error('Please ensure firebase-service-account.json exists in project root or set environment variables.');
                throw error; // Throw to prevent app from running without Firebase
            }
        } else {
            console.error('Firebase Admin: Missing Environment Variables in Production!');
            if (!process.env.FIREBASE_PRIVATE_KEY) console.error(' -> Missing: FIREBASE_PRIVATE_KEY');
            if (!process.env.FIREBASE_CLIENT_EMAIL) console.error(' -> Missing: FIREBASE_CLIENT_EMAIL');
            if (!process.env.FIREBASE_PROJECT_ID) console.error(' -> Missing: FIREBASE_PROJECT_ID');
            throw new Error('Firebase Admin: Missing required environment variables in production');
        }
    }
} else {
    isInitialized = true;
}

// Export auth/firestore only if app is initialized
if (!isInitialized) {
    throw new Error('Firebase Admin failed to initialize. Check logs above.');
}

export const adminDb = admin.firestore();
