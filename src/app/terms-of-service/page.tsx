import { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: { canonical: '/terms-of-service' },
    title: 'Terms of Service | Sinbadnet',
    description: 'Terms and conditions for using Sinbadnet\'s website and services.',
};

export default function TermsOfServicePage() {
    return (
        <div className="bg-white dark:bg-neutral-950 transition-colors">
            <section className="relative bg-neutral-900 text-white pt-32 pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
                    <p className="text-neutral-300 text-lg">Last Updated: December 25, 2025</p>
                </div>
            </section>

            <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <h2>1. Agreement to Terms</h2>
                    <p>
                        By accessing and using the Sinbadnet website ("Website"), you accept and agree to be bound by these
                        Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Website.
                    </p>
                    <p>
                        These Terms apply to all visitors, users, and others who access or use the Website.
                    </p>

                    <h2>2. Description of Services</h2>
                    <p>
                        Sinbadnet provides game publishing services for the MENA (Middle East and North Africa) region.
                        Our services include, but are not limited to:
                    </p>
                    <ul>
                        <li>Game localization and linguistic quality assurance (LQA)</li>
                        <li>Marketing and user acquisition (UA)</li>
                        <li>Community management</li>
                        <li>Quality assurance (QA) testing</li>
                        <li>Full publishing support</li>
                    </ul>
                    <p>
                        This Website serves as an informational platform about our services and a means to contact us
                        for business inquiries.
                    </p>

                    <h2>3. Use of Website</h2>

                    <h3>3.1 Permitted Use</h3>
                    <p>You may use this Website for lawful purposes only, including:</p>
                    <ul>
                        <li>Learning about our services</li>
                        <li>Contacting us for business inquiries</li>
                        <li>Reviewing case studies and portfolio items</li>
                        <li>Applying for job opportunities</li>
                    </ul>

                    <h3>3.2 Prohibited Use</h3>
                    <p>You agree not to:</p>
                    <ul>
                        <li>Use the Website for any illegal or unauthorized purpose</li>
                        <li>Violate any laws in your jurisdiction (including but not limited to copyright laws)</li>
                        <li>Transmit any viruses, malware, or harmful code</li>
                        <li>Attempt to gain unauthorized access to any portion of the Website</li>
                        <li>Interfere with or disrupt the Website or servers</li>
                        <li>Collect or harvest any personally identifiable information from the Website</li>
                        <li>Use automated systems (bots, scrapers) to access the Website</li>
                        <li>Impersonate any person or entity</li>
                        <li>Submit false or misleading information</li>
                    </ul>

                    <h2>4. Intellectual Property Rights</h2>

                    <h3>4.1 Our Content</h3>
                    <p>
                        The Website and its entire contents, features, and functionality (including but not limited to all
                        information, software, text, displays, images, video, audio, design, and the selection and arrangement
                        thereof) are owned by Sinbadnet, its licensors, or other providers of such material and are protected
                        by copyright, trademark, patent, trade secret, and other intellectual property laws.
                    </p>

                    <h3>4.2 Trademarks</h3>
                    <p>
                        The Sinbadnet name, logo, and all related names, logos, product and service names, designs, and slogans
                        are trademarks of Sinbadnet. You may not use such marks without our prior written permission.
                    </p>

                    <h3>4.3 Client Work and Case Studies</h3>
                    <p>
                        Case studies, client logos, and portfolio items displayed on this Website are used with permission
                        or under applicable fair use provisions. All rights to client materials remain with their respective owners.
                    </p>

                    <h2>5. User Submissions</h2>
                    <p>
                        When you submit information through our contact form, job applications, or any other submission:
                    </p>
                    <ul>
                        <li>You grant us the right to use the information for the purposes stated in our Privacy Policy</li>
                        <li>You represent that you have the right to submit such information</li>
                        <li>You agree that all information submitted is accurate and truthful</li>
                        <li>You acknowledge that we are not obligated to use or respond to your submission</li>
                    </ul>

                    <h2>6. Third-Party Links</h2>
                    <p>
                        Our Website may contain links to third-party websites or services that are not owned or controlled by
                        Sinbadnet. We have no control over, and assume no responsibility for, the content, privacy policies,
                        or practices of any third-party websites or services.
                    </p>
                    <p>
                        You acknowledge and agree that Sinbadnet shall not be responsible or liable for any damage or loss
                        caused by your use of any third-party content, goods, or services.
                    </p>

                    <h2>7. Disclaimer of Warranties</h2>
                    <p>
                        Your use of the Website is at your sole risk. The Website is provided on an "AS IS" and "AS AVAILABLE"
                        basis without warranties of any kind, either express or implied, including but not limited to:
                    </p>
                    <ul>
                        <li>Warranties of merchantability</li>
                        <li>Fitness for a particular purpose</li>
                        <li>Non-infringement</li>
                        <li>Accuracy, reliability, or completeness of content</li>
                        <li>Uninterrupted or error-free operation</li>
                    </ul>
                    <p>
                        We do not warrant that the Website will be secure, free from bugs, viruses, or other harmful components.
                    </p>

                    <h2>8. Limitation of Liability</h2>
                    <p>
                        To the fullest extent permitted by applicable law, Sinbadnet shall not be liable for any indirect,
                        incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether
                        incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:
                    </p>
                    <ul>
                        <li>Your access to or use of (or inability to access or use) the Website</li>
                        <li>Any conduct or content of any third party on the Website</li>
                        <li>Unauthorized access, use, or alteration of your transmissions or content</li>
                    </ul>
                    <p>
                        In no event shall our aggregate liability exceed one hundred dollars ($100 USD).
                    </p>

                    <h2>9. Indemnification</h2>
                    <p>
                        You agree to defend, indemnify, and hold harmless Sinbadnet and its officers, directors, employees,
                        and agents from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses,
                        or fees (including reasonable attorneys' fees) arising out of or relating to:
                    </p>
                    <ul>
                        <li>Your violation of these Terms</li>
                        <li>Your use of the Website</li>
                        <li>Your violation of any rights of another party</li>
                    </ul>

                    <h2>10. Governing Law and Jurisdiction</h2>
                    <p>
                        These Terms shall be governed by and construed in accordance with the laws of the United Arab Emirates,
                        without regard to its conflict of law provisions.
                    </p>
                    <p>
                        Any disputes arising from these Terms or your use of the Website shall be subject to the exclusive
                        jurisdiction of the courts located in the United Arab Emirates.
                    </p>

                    <h2>11. Changes to Terms</h2>
                    <p>
                        We reserve the right to modify or replace these Terms at any time at our sole discretion. If a revision
                        is material, we will provide at least 30 days' notice prior to any new terms taking effect.
                    </p>
                    <p>
                        Your continued use of the Website after any changes constitutes acceptance of those changes. It is your
                        responsibility to review these Terms periodically.
                    </p>

                    <h2>12. Severability</h2>
                    <p>
                        If any provision of these Terms is held to be invalid or unenforceable, such provision shall be struck
                        and the remaining provisions shall remain in full force and effect.
                    </p>

                    <h2>13. Entire Agreement</h2>
                    <p>
                        These Terms, together with our Privacy Policy, constitute the entire agreement between you and Sinbadnet
                        regarding the use of the Website and supersede all prior agreements and understandings.
                    </p>

                    <h2>14. No Waiver</h2>
                    <p>
                        Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                    </p>

                    <h2>15. Contact Information</h2>
                    <p>
                        If you have any questions about these Terms, please contact us:
                    </p>
                    <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 my-6">
                        <p className="mb-2"><strong>Sinbadnet</strong></p>
                        <p className="mb-2">Email: <a href="mailto:legal@sinbadnet.com" className="text-primary-600 hover:text-primary-700">legal@sinbadnet.com</a></p>
                        <p className="mb-0">General Inquiries: <a href="/contact" className="text-primary-600 hover:text-primary-700">Contact Page</a></p>
                    </div>

                    <div className="bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-600 p-6 my-8">
                        <p className="text-sm text-neutral-700 dark:text-neutral-300 mb-0">
                            <strong>Note:</strong> These Terms of Service are provided as a standard template. For specific legal
                            requirements in your jurisdiction or industry, please consult with a qualified attorney.
                        </p>
                    </div>

                    <hr className="my-8 border-neutral-200 dark:border-neutral-800" />

                    <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">
                        By using this Website, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                    </p>
                </div>
            </section>
        </div>
    );
}
