# Sinbadnet B2B Website

A professional Next.js 14 website for a MENA-focused game publishing services provider with dynamic content management and admin panel.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth with MFA
- **Storage**: Firebase Storage
- **Hosting**: Vercel
- **Icons**: Lucide React
- **Rich Text**: Tiptap Editor

## � Features

- ✅ Responsive design with dark mode support
- ✅ Dynamic content management via Firebase
- ✅ Comprehensive admin panel for content editing
- ✅ Service pages with detailed information
- ✅ Portfolio/case studies showcase
- ✅ Contact form (powered by Formspree)
- ✅ Careers page with job listings
- ✅ Privacy Policy & Terms of Service pages
- ✅ Cookie consent banner (GDPR compliant)
- ✅ SEO optimized with sitemap & Open Graph tags
- ✅ Security headers configured
- ✅ Accessibility features (WCAG compliant)

## 📁 Project Structure

```
sinbadnet-web/
├── src/
│   ├── app/                # Next.js 14 App Router pages
│   │   ├── page.tsx        # Homepage
│   │   ├── about/          # About page
│   │   ├── services/       # Services pages
│   │   ├── case-studies/   # Portfolio pages
│   │   ├── contact/        # Contact page
│   │   ├── careers/        # Careers page
│   │   ├── admin/          # Admin panel
│   │   ├── login/          # Login page
│   │   ├── privacy-policy/ #  Privacy Policy
│   │   ├── terms-of-service/ # Terms of Service
│   │   ├── sitemap.ts      # Dynamic sitemap
│   │   └── layout.tsx      # Root layout
│   ├── components/         # Reusable React components
│   ├── contexts/           # React contexts (Auth)
│   └── lib/                # Utilities and Firebase config
├── public/                 # Static assets
├── SECURITY.md             # Security documentation
├── IMAGE-SIZE-GUIDE.md     # Image sizing reference
├── COMPLETE-ADMIN-GUIDE.md # Admin panel usage guide
└── README.md               # This file
```

## �️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Firebase project (see Firebase Setup below)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd sinbadnet-web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory based on `.env.example`:

```bash
cp .env.example .env.local
```

Fill in the required environment variables:

**Firebase (Client-side - Required)**
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Firebase Admin (Server-side - Required for admin features)**
```env
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=firebase-admin@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

> **Note**: See `ENV_VARIABLES.md` for detailed information on each variable.

### 4. Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Firebase Storage
4. Enable Authentication (Email/Password)
5. Download service account key (Settings > Service Accounts)
6. Configure Firestore rules (see `FIRESTORE-SETUP.md`)
7. Deploy Firestore rules:

```bash
firebase deploy --only firestore:rules
```

### 5. Initialize Site Settings

Run the initialization script to create default site settings in Firestore:

```bash
node init-site-settings.js
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 7. Create Admin Account

1. Visit [http://localhost:3000/login](http://localhost:3000/login)
2. Sign up with your email
3. Manually add your email to the `admins` collection in Firestore
4. Enable MFA (see `ENABLE-MFA-INSTRUCTIONS.md`)

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Adding New Content

Use the admin panel at `/admin` to manage:
- Site settings (hero, footer, contact info)
- Services
- Case studies
- Job vacancies

See `COMPLETE-ADMIN-GUIDE.md` for detailed instructions.

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub/GitLab/Bitbucket
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

For detailed deployment instructions, see `DEPLOYMENT.md`.

### Environment Variables in Vercel

Add all variables from `.env.local` to your Vercel project settings:
- Settings > Environment Variables
- Paste the FIREBASE_PRIVATE_KEY exactly as it appears (with quotes and newlines)

## 📚 Documentation

- [IMAGE-SIZE-GUIDE.md](./IMAGE-SIZE-GUIDE.md) - Image sizing guidelines
- [COMPLETE-ADMIN-GUIDE.md](./COMPLETE-ADMIN-GUIDE.md) - Admin panel usage
- [SECURITY.md](./SECURITY.md) - Security practices and policies
- [FIRESTORE-SETUP.md](./FIRESTORE-SETUP.md) - Firestore configuration
- [ENABLE-MFA-INSTRUCTIONS.md](./ENABLE-MFA-INSTRUCTIONS.md) - MFA setup

## 🔒 Security

- Security headers configured in `next.config.js`
- Content Security Policy (CSP) enabled
- Firebase security rules protect admin operations
- MFA required for admin accounts
- Cookie consent banner (GDPR compliant)

See [SECURITY.md](./SECURITY.md) for complete security documentation.

## ♿ Accessibility

- WCAG 2.1 Level AA compliant
- Keyboard navigation support
- Screen reader friendly
- Skip-to-content link
- ARIA labels for navigation
- Focus indicators

## 🔍 SEO

- Dynamic sitemap generation (`/sitemap.xml`)
- robots.txt configuration
- Open Graph meta tags for social sharing
- Twitter Card support
- JSON-LD structured data
- Optimized meta descriptions

## 🐛 Troubleshooting

### Build Errors

**Firebase Private Key Issues**:
- Ensure `FIREBASE_PRIVATE_KEY` includes quotes and `\n` characters
- Check for proper escaping in Vercel environment variables

**Module Not Found**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Runtime Issues

**Firestore Permission Denied**:
- Check `.firestore.rules` configuration
- Verify admin email in `admins` collection

**Images Not Loading**:
- Verify Firebase Storage rules allow public read
- Check image URLs in Firestore

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📝 License

All rights reserved © 2025 Sinbadnet

## 🆘 Support

For technical support, contact:
- Email: dev@sinbadnet.com
- For security issues: security@sinbadnet.com

---

**Version**: 1.0  
**Last Updated**: December 25, 2025
