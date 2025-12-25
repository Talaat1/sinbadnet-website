# Security Policy

## Security Practices

This document outlines the security measures implemented in the Sinbadnet website.

## Security Headers

We implement the following security headers:

- **Strict-Transport-Security (HSTS)**: Enforces HTTPS connections
- **X-Frame-Options**: Prevents clickjacking attacks by denying iframe embedding
- **X-Content-Type-Options**: Prevents MIME-sniffing attacks
- **X-XSS-Protection**: Enables browser XSS filtering
- **Referrer-Policy**: Controls referrer information sent with requests
- **Permissions-Policy**: Restricts access to browser features
- **Content-Security-Policy (CSP)**: Mitigates XSS and data injection attacks

## Firebase Security

### Firestore Rules

Our Firestore security rules (`firestore.rules`) implement:

- **Public Read Access**: Services, case studies, settings, and vacancies are publicly readable
- **Admin-Only Write Access**: Only authenticated admin users can modify content
- **Immutable Audit Logs**: Logs can only be created, never modified or deleted
- **Admin Verification**: All write operations verify admin status via the `admins` collection

### Authentication

- **Firebase Authentication**: Used for admin panel access
- **Multi-Factor Authentication (MFA)**: Required for admin accounts
- **Email Verification**: Required for all admin users

## Data Protection

### Personal Information

- **Contact Form Data**: Processed by Formspree, forwarded via email
- **Job Applications**: Stored temporarily for recruitment purposes
- **No PII Storage**: We don't store personal information in client-side storage except for cookie consent preferences

### Environment Variables

Sensitive credentials are stored in environment variables:

- Firebase service account credentials (server-side only)
- API keys are properly scoped and restricted
- Never exposed in client-side code

## Third-Party Services

We use the following vetted third-party services:

1. **Firebase/Firestore** - Data storage and authentication
2. **Vercel** - Hosting platform
3. **Formspree** - Contact form handling
4. **Google Fonts** - Typography (self-hosted when possible)

All third-party services are configured with minimal permissions.

## Spam Prevention

- Cookie-based consent tracking
- Form validation (client and server-side when applicable)
- Rate limiting considerations documented

**Note**: reCAPTCHA can be added if spam becomes an issue.

## Reporting Security Vulnerabilities

If you discover a security vulnerability, please report it to:

**Email**: security@sinbadnet.com

Please do not publicly disclose security issues until they have been addressed.

## Updates and Audits

- Security headers are reviewed and updated regularly
- Firebase rules are audited quarterly
- Dependencies are kept up to date
- Security patches are applied promptly

## Compliance

- **GDPR**: Privacy Policy and cookie consent banner implemented
- **Data Retention**: Documented in Privacy Policy
- **User Rights**: Users can request data deletion

## Best Practices

### For Developers

1. Never commit secrets or API keys to the repository
2. Use environment variables for all sensitive data
3. Review Firebase rules before deploying changes
4. Test security headers locally before deployment
5. Keep dependencies updated (run `npm audit` regularly)

### For Admins

1. Enable MFA on your account immediately
2. Use strong, unique passwords
3. Don't share admin credentials
4. Log out when finished with admin tasks
5. Report suspicious activity immediately

---

**Last Updated**: December 25, 2025
**Next Review**: March 25, 2026
