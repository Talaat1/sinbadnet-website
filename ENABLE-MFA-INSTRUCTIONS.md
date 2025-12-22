# Enable TOTP MFA for Firebase

This is a **one-time setup** to enable Authenticator App (TOTP) MFA for your Firebase project.

## Steps:

### 1. Download Service Account Key
1. Go to [Firebase Service Accounts](https://console.firebase.google.com/project/sinbadnet-website/settings/serviceaccounts/adminsdk)
2. Click **"Generate new private key"**
3. Save the downloaded JSON file as **`firebase-service-account.json`** in this folder

### 2. Run the enable script
```bash
node enable-mfa.js
```

### 3. Delete the service account file (security)
```bash
del firebase-service-account.json
```

### 4. Test your login
Visit `http://localhost:3002/login` and the QR code should appear!

---

**Note**: The `firebase-service-account.json` file is already in `.gitignore` for security, but you should delete it after running the script since it's only needed once.
