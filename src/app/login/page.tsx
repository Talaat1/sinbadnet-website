'use client';

import { useState, useEffect } from 'react';
import {
    signInWithEmailAndPassword,
    multiFactor,
    getMultiFactorResolver,
    TotpMultiFactorGenerator,
    TotpSecret,
    MultiFactorResolver,
    MultiFactorAssertion,
    MultiFactorError
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // MFA States
    const [step, setStep] = useState<'login' | 'mfa-enroll' | 'mfa-verify'>('login');
    const [resolver, setResolver] = useState<MultiFactorResolver | null>(null);
    const [totpSecret, setTotpSecret] = useState<TotpSecret | null>(null);
    const [qrCodeUrl, setQrCodeUrl] = useState('');

    const router = useRouter();

    // Basic Sign In
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Check if user has MFA enabled
            if (multiFactor(user).enrolledFactors.length > 0) {
                // This shouldn't normally happen on a fresh user, but if it does, 
                // signInWithEmailAndPassword would typically throw an MFA error if MFA is REQUIRED.
                router.push('/admin');
            } else {
                // First time login - Start MFA Enrollment
                // Note: We proceed with MFA enrollment even if email isn't verified,
                // since the user has already authenticated with password
                try {
                    const session = await multiFactor(user).getSession();
                    const secret = await TotpMultiFactorGenerator.generateSecret(session);
                    setTotpSecret(secret);
                    setQrCodeUrl(secret.generateQrCodeUrl(email, 'Sinbadnet Admin'));
                    setStep('mfa-enroll');
                } catch (mfaError: any) {
                    if (mfaError.code === 'auth/unverified-email') {
                        setError('Please verify your email before setting up MFA. Contact your administrator.');
                    } else {
                        throw mfaError; // Re-throw other errors
                    }
                }
            }
        } catch (err: any) {
            if (err.code === 'auth/multi-factor-auth-required') {
                // user has MFA enabled, handle verification
                const resolver = getMultiFactorResolver(auth, err as MultiFactorError);
                setResolver(resolver);
                setStep('mfa-verify');
            } else {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    // MFA Enrollment Finishing
    const handleEnrollment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!totpSecret) return;

        setLoading(true);
        setError('');

        try {
            const cleanCode = verificationCode.trim();
            const assertion = TotpMultiFactorGenerator.assertionForEnrollment(totpSecret, cleanCode);
            await multiFactor(auth.currentUser!).enroll(assertion, 'Google Authenticator');
            router.push('/admin');
        } catch (err: any) {
            console.error('Enrollment error:', err);
            setError(`Invalid code. Please try again. Error: ${err.code || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    // MFA Verification Finishing
    const handleVerification = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!resolver) return;

        setLoading(true);
        setError('');

        try {
            console.log('Attempting MFA verification...');
            console.log('Resolver hints:', resolver.hints);
            console.log('Code length:', verificationCode.trim().length);

            const cleanCode = verificationCode.trim();
            const selectedHint = resolver.hints[0];

            console.log('Selected hint UID:', selectedHint.uid);
            console.log('Clean code:', cleanCode);

            const assertion = TotpMultiFactorGenerator.assertionForSignIn(selectedHint.uid, cleanCode);
            await resolver.resolveSignIn(assertion);

            console.log('MFA verification successful!');
            router.push('/admin');
        } catch (err: any) {
            console.error('Verification error details:', {
                code: err.code,
                message: err.message,
                fullError: err
            });
            setError(`Invalid code. Please try again. Error: ${err.code || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-inter">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="text-center text-4xl font-extrabold text-white mb-2">
                    Sinbadnet Admin
                </h2>
                <p className="text-center text-neutral-400">
                    Secure Access Control
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-neutral-800 py-8 px-4 shadow-xl border border-neutral-700 sm:rounded-2xl sm:px-10">

                    {error && (
                        <div className="mb-4 bg-red-900/50 border border-red-500 text-red-100 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    {step === 'login' && (
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-neutral-300">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="mt-1 block w-full bg-neutral-900 border border-neutral-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                    placeholder="admin@sinbadnet.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-300">Password</label>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="mt-1 block w-full bg-neutral-900 border border-neutral-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-50"
                            >
                                {loading ? 'Authenticating...' : 'Sign In'}
                            </button>
                        </form>
                    )}

                    {step === 'mfa-enroll' && (
                        <div className="space-y-6 text-center">
                            <h3 className="text-lg font-bold text-white">Enable Multi-Factor Authentication</h3>
                            <p className="text-sm text-neutral-400">
                                Scan this QR code with your Authenticator App (like Google Authenticator)
                            </p>

                            <div className="bg-white p-4 rounded-xl inline-block">
                                <QRCodeSVG value={qrCodeUrl} size={180} />
                            </div>

                            <form onSubmit={handleEnrollment} className="space-y-4 text-left">
                                <div>
                                    <label className="block text-sm font-medium text-neutral-300">Enter Verification Code</label>
                                    <input
                                        type="text"
                                        required
                                        value={verificationCode}
                                        onChange={(e) => setVerificationCode(e.target.value)}
                                        className="mt-1 block w-full bg-neutral-900 border border-neutral-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                                        placeholder="000000"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
                                >
                                    {loading ? 'Verifying...' : 'Finish Setup'}
                                </button>
                            </form>
                        </div>
                    )}

                    {step === 'mfa-verify' && (
                        <div className="space-y-6 text-center">
                            <h3 className="text-lg font-bold text-white">Security Check</h3>
                            <p className="text-sm text-neutral-400">
                                Enter the 6-digit code from your Authenticator App
                            </p>

                            <form onSubmit={handleVerification} className="space-y-4 text-left">
                                <div>
                                    <label className="block text-sm font-medium text-neutral-300">Verification Code</label>
                                    <input
                                        type="text"
                                        required
                                        maxLength={6}
                                        value={verificationCode}
                                        onChange={(e) => setVerificationCode(e.target.value)}
                                        className="mt-1 block w-full bg-neutral-900 border border-neutral-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 outline-none text-center text-2xl tracking-widest"
                                        placeholder="000000"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
                                >
                                    {loading ? 'Verifying...' : 'Verify & Enter'}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
