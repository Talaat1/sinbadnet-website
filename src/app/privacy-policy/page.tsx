import { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: { canonical: '/privacy-policy' },
    title: 'Privacy Policy | Sinbadnet',
    description: 'Our privacy policy explains how Sinbadnet collects, uses, and protects your personal information.',
};

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-white dark:bg-neutral-950 transition-colors">
            <section className="relative bg-neutral-900 text-white pt-32 pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-neutral-300 text-lg">Last Updated: December 25, 2025</p>
                </div>
            </section>

            <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <h2>1. Introduction</h2>
                    <p>
                        Welcome to Sinbadnet ("we," "our," or "us"). We are committed to protecting your personal information
                        and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
                        your information when you visit our website.
                    </p>

                    <h2>2. Information We Collect</h2>

                    <h3>2.1 Information You Provide to Us</h3>
                    <p>We collect information that you voluntarily provide when you:</p>
                    <ul>
                        <li><strong>Contact Us:</strong> When you fill out our contact form, we collect your name, email address,
                            company name, selected service interests, and any messages you send us.</li>
                        <li><strong>Apply for Jobs:</strong> When you submit a job application through our careers page,
                            we collect your contact information and any details you provide in your application.</li>
                    </ul>

                    <h3>2.2 Information Automatically Collected</h3>
                    <p>When you visit our website, we automatically collect certain information about your device, including:</p>
                    <ul>
                        <li>Browser type and version</li>
                        <li>Operating system</li>
                        <li>IP address</li>
                        <li>Pages visited and time spent on pages</li>
                        <li>Referring website</li>
                        <li>Click patterns and navigation paths</li>
                    </ul>

                    <h3>2.3 Cookies and Tracking Technologies</h3>
                    <p>
                        We use cookies and similar tracking technologies to track activity on our website and store certain information.
                        Cookies are files with small amounts of data that may include an anonymous unique identifier. You can instruct
                        your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept
                        cookies, you may not be able to use some portions of our website.
                    </p>
                    <p>We use cookies for:</p>
                    <ul>
                        <li>Authentication and security</li>
                        <li>Preferences and settings (e.g., dark mode selection)</li>
                        <li>Analytics and performance monitoring</li>
                        <li>Tracking cookie consent preferences</li>
                    </ul>

                    <h2>3. How We Use Your Information</h2>
                    <p>We use the information we collect for the following purposes:</p>
                    <ul>
                        <li><strong>Communication:</strong> To respond to your inquiries, questions, and requests</li>
                        <li><strong>Service Delivery:</strong> To provide information about our game publishing services</li>
                        <li><strong>Business Operations:</strong> To process job applications and recruit talent</li>
                        <li><strong>Analytics:</strong> To understand how visitors use our website and improve user experience</li>
                        <li><strong>Marketing:</strong> To send you information about our services (with your consent)</li>
                        <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
                    </ul>

                    <h2>4. Third-Party Services</h2>
                    <p>We use the following third-party services that may collect, store, or process your information:</p>

                    <h3>4.1 Formspree</h3>
                    <p>
                        Our contact form is powered by Formspree, which processes and forwards form submissions to us via email.
                        Formspree may collect your email address and form data. For more information, see
                        <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700"> Formspree's Privacy Policy</a>.
                    </p>

                    <h3>4.2 Google Firebase & Firestore</h3>
                    <p>
                        Our website uses Firebase for hosting, authentication, and data storage. Firebase may collect and process
                        technical information about your visit. For more information, see
                        <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700"> Google Firebase Privacy Policy</a>.
                    </p>

                    <h3>4.3 Google Analytics</h3>
                    <p>
                        We use Google Analytics to analyze website traffic and usage patterns. Google Analytics uses cookies
                        to collect information anonymously. You can opt-out of Google Analytics by installing the
                        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700"> Google Analytics Opt-out Browser Add-on</a>.
                    </p>

                    <h3>4.4 Vercel</h3>
                    <p>
                        Our website is hosted on Vercel, which may collect technical information for hosting and performance purposes.
                        See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700">Vercel's Privacy Policy</a>.
                    </p>

                    <h2>5. Data Storage and Security</h2>
                    <p>
                        We implement appropriate technical and organizational security measures to protect your personal information
                        against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over
                        the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                    </p>
                    <p>Your data is stored:</p>
                    <ul>
                        <li>On secure Firebase/Firestore servers</li>
                        <li>In our email system (for contact form submissions)</li>
                        <li>For administrative and legal purposes only</li>
                    </ul>

                    <h2>6. Data Retention</h2>
                    <p>
                        We retain your personal information only for as long as necessary to fulfill the purposes outlined in this
                        Privacy Policy, unless a longer retention period is required or permitted by law. Specifically:
                    </p>
                    <ul>
                        <li><strong>Contact Form Data:</strong> Retained for up to 3 years for business communication purposes</li>
                        <li><strong>Job Applications:</strong> Retained for up to 2 years for recruitment purposes</li>
                        <li><strong>Analytics Data:</strong> Anonymized and retained for statistical analysis indefinitely</li>
                    </ul>

                    <h2>7. Your Privacy Rights</h2>
                    <p>
                        Depending on your location, you may have the following rights regarding your personal information:
                    </p>
                    <ul>
                        <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                        <li><strong>Correction:</strong> Request that we correct any inaccurate information</li>
                        <li><strong>Deletion:</strong> Request that we delete your personal information</li>
                        <li><strong>Objection:</strong> Object to our processing of your personal information</li>
                        <li><strong>Portability:</strong> Request transfer of your data to another service</li>
                        <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing at any time</li>
                    </ul>
                    <p>
                        To exercise any of these rights, please contact us at the email address provided below.
                    </p>

                    <h2>8. Children's Privacy</h2>
                    <p>
                        Our website is not intended for children under the age of 16. We do not knowingly collect personal
                        information from children. If you believe we have collected information from a child, please contact us
                        immediately so we can delete it.
                    </p>

                    <h2>9. International Data Transfers</h2>
                    <p>
                        Your information may be transferred to and maintained on servers located outside of your country, where
                        data protection laws may differ. By using our website, you consent to such transfers.
                    </p>

                    <h2>10. GDPR Compliance (For EU Users)</h2>
                    <p>
                        If you are located in the European Economic Area (EEA), we process your personal information based on the
                        following legal grounds:
                    </p>
                    <ul>
                        <li><strong>Consent:</strong> You have given consent for specific purposes</li>
                        <li><strong>Contract:</strong> Processing is necessary to fulfill our services</li>
                        <li><strong>Legitimate Interests:</strong> Processing is in our legitimate business interests</li>
                        <li><strong>Legal Obligation:</strong> Processing is required by law</li>
                    </ul>

                    <h2>11. Changes to This Privacy Policy</h2>
                    <p>
                        We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated
                        "Last Updated" date. We encourage you to review this Privacy Policy periodically. Your continued use of our
                        website after changes constitutes acceptance of the updated policy.
                    </p>

                    <h2>12. Contact Us</h2>
                    <p>
                        If you have questions, concerns, or requests regarding this Privacy Policy or our data practices,
                        please contact us at:
                    </p>
                    <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 my-6">
                        <p className="mb-2"><strong>Sinbadnet</strong></p>
                        <p className="mb-2">Email: <a href="mailto:privacy@sinbadnet.com" className="text-primary-600 hover:text-primary-700">privacy@sinbadnet.com</a></p>
                        <p className="mb-0">For general inquiries, visit our <a href="/contact" className="text-primary-600 hover:text-primary-700">Contact Page</a></p>
                    </div>

                    <div className="bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-600 p-6 my-8">
                        <p className="text-sm text-neutral-700 dark:text-neutral-300 mb-0">
                            <strong>Note:</strong> This Privacy Policy is provided as a standard template for informational purposes.
                            For specific legal advice or compliance requirements in your jurisdiction, please consult with a qualified attorney.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
