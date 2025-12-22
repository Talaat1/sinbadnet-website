# Firestore Setup Instructions

## Step 1: Enable Firestore Database

1. Go to [Firebase Console - Firestore](https://console.firebase.google.com/project/sinbadnet-website/firestore)
2. Click **"Create database"**
3. Choose **"Start in production mode"** (we'll set rules later)
4. Select a location: **Choose the closest to UAE** (probably `europe-west1` or `asia-south1`)
5. Click **"Enable"**

This will take about 1-2 minutes to provision.

## Step 2: Set Security Rules

After Firestore is enabled:
1. Go to the **"Rules"** tab
2. Replace the rules with these (which only allow authenticated admins to write):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read services and case studies (public website)
    match /services/{document=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == 'mat@sinbadnet.com';
    }
    
    match /caseStudies/{document=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == 'mat@sinbadnet.com';
    }

    match /settings/{document=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == 'mat@sinbadnet.com';
    }
  }
}
```

3. Click **"Publish"**

## Step 3: Run the data migration script

Once Firestore is enabled, run:
```bash
node migrate-to-firestore.js
```

This will copy your existing services and case studies into Firestore.

---

**Once you've completed Step 1 (enabled Firestore), let me know and I'll help with the rest!**
