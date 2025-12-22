'use client';

export default function TestEnvPage() {
    return (
        <div className="p-8 bg-neutral-900 min-h-screen text-white">
            <h1 className="text-2xl font-bold mb-4">Environment Variables Test</h1>
            <pre className="bg-neutral-800 p-4 rounded">
                {JSON.stringify({
                    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? 'Loaded (hidden)' : 'MISSING',
                    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'MISSING',
                    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'MISSING',
                    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'MISSING',
                    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'MISSING',
                    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ? 'Loaded (hidden)' : 'MISSING',
                    adminEmail: process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'MISSING',
                }, null, 2)}
            </pre>
        </div>
    );
}
