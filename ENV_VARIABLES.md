# Environment Variables Documentation

This document explains all environment variables used in the Sinbadnet website.

## 📋 Overview

The application uses two types of environment variables:
- **Client-side** (`NEXT_PUBLIC_*`): Exposed to the browser
- **Server-side**: Only available in server components and API routes

## 🔑 Required Variables

### Firebase Client Configuration

These variables are required for Firebase SDK initialization in the browser.

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

**Where to find**: Firebase Console > Project Settings > General > Your apps > SDK setup and configuration

**Security Note**: These are safe to expose in client-side code. Firebase Security Rules protect your data.

---

### Firebase Admin Configuration

These variables are required for server-side Firebase Admin SDK.

```env
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

**Where to find**:
1. Go to Firebase Console > Project Settings > Service Accounts
2. Click "Generate New Private Key"
3. Download the JSON file
4. Extract values:
   - `FIREBASE_PROJECT_ID` = `project_id`
   - `FIREBASE_CLIENT_EMAIL` = `client_email`
   - `FIREBASE_PRIVATE_KEY` = `private_key` (keep quotes and `\n` characters)

**Example**:
```env
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBg...\n-----END PRIVATE KEY-----\n"
```

**Security Warning**: ⚠️ Never commit these to Git! Keep them secret.

---

## 🔧 Optional Variables

### Google Analytics (Currently Skipped)

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Where to find**: Google Analytics > Admin > Data Streams > Measurement ID

**Purpose**: Track website analytics (not currently implemented)

---

### reCAPTCHA (For Future Use)

```env
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
```

**Where to find**: [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)

**Purpose**: Spam protection for contact form (implement if spam becomes an issue)

---

## 📝 Setup Instructions

### Local Development

1. Copy the example file:
```bash
cp .env.example .env.local
```

2. Fill in all required variables

3. Never commit `.env.local` to Git

### Vercel Deployment

1. Go to your Vercel project
2. Settings > Environment Variables
3. Add each variable individually
4. Select which environments (Production, Preview, Development)

**Important for FIREBASE_PRIVATE_KEY**:
- Click "Add" for the variable
- Paste the entire key including quotes and newlines
- It should look like: `"-----BEGIN PRIVATE KEY-----\n...`

### Testing Variables

Create a test page at `/test-env` to verify variables are loaded:

```typescript
// src/app/test-env/page.tsx
export default function TestEnv() {
  return (
    <div>
      <h1>Environment Check</h1>
      <p>API Key: {process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✓ Loaded' : '✗ Missing'}</p>
      <p>Project ID: {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? '✓ Loaded' : '✗ Missing'}</p>
    </div>
  );
}
```

> **Security**: Remove this test page before production deployment!

---

## 🔒 Security Best Practices

### DO:
- ✅ Use `.env.local` for local development
- ✅ Add `.env.local` to `.gitignore`
- ✅ Store secrets in Vercel environment variables
- ✅ Rotate keys regularly
- ✅ Use different Firebase projects for dev/prod

### DON'T:
- ❌ Commit `.env.local` to Git
- ❌ Share environment variables in public channels
- ❌ Hard-code secrets in source code
- ❌ Reuse the same Firebase project for dev/prod

---

## 🐛 Troubleshooting

### "Firebase: Error (auth/invalid-api-key)"
**Cause**: `NEXT_PUBLIC_FIREBASE_API_KEY` is missing or incorrect  
**Solution**: Check Firebase Console > Project Settings > Your apps

### "Firebase Admin: Authentication failed"
**Cause**: Server-side Firebase credentials are incorrect  
**Solution**: Re-download service account JSON and update variables

### Vercel Build Fails with Firebase Error
**Cause**: Environment variables not set in Vercel  
**Solution**: Go to Vercel Project > Settings > Environment Variables

### Private Key Format Error
**Cause**: `FIREBASE_PRIVATE_KEY` missing quotes or `\n` newlines  
**Solution**: Ensure the value is exactly:
```
"-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
```

---

## 📞 Need Help?

If you're stuck with environment variable configuration:
1. Double-check variable names (typos are common!)
2. Verify values in Firebase Console
3. Test locally before deploying
4. Check Vercel deployment logs for specific errors

---

**Last Updated**: December 25, 2025
