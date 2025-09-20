# Firebase Setup Guide for Lost & Found Portal

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `lost-found-portal-apcoer`
4. Enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Click "Save"

## Step 3: Create Firestore Database

1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (we'll add security rules later)
4. Select a location (choose closest to your region)
5. Click "Done"

## Step 4: Enable Firebase Storage

1. Go to "Storage"
2. Click "Get started"
3. Choose "Start in test mode"
4. Select same location as Firestore
5. Click "Done"

## Step 5: Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web app" icon (</>)
4. Enter app nickname: "Lost & Found Portal"
5. Click "Register app"
6. Copy the Firebase configuration object

## Step 6: Update Configuration

Replace the placeholder config in `src/firebase/config.js` with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-actual-app-id"
};
```

## Step 7: Set Up Security Rules

### Firestore Rules
Go to Firestore Database > Rules and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all users
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write access only to authenticated users
    match /lost_items/{itemId} {
      allow write: if request.auth != null;
    }
    
    match /archive_items/{itemId} {
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Rules
Go to Storage > Rules and replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /lost-items/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 8: Create Teacher Account

1. Go to Authentication > Users
2. Click "Add user"
3. Enter email: `teacher@apcoer.edu`
4. Enter password: `admin123` (or your preferred password)
5. Click "Add user"

## Step 9: Test the Application

1. Run `npm start`
2. Open http://localhost:3000
3. Test student view (no login required)
4. Test teacher login with created credentials
5. Try adding a lost item with image upload
6. Test marking items as collected

## Step 10: Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts to deploy
4. Update Firebase config for production if needed

## Troubleshooting

### Common Issues:
1. **Authentication errors**: Check if Email/Password is enabled
2. **Firestore errors**: Verify security rules are set correctly
3. **Storage errors**: Check storage rules and file size limits
4. **CORS errors**: Ensure Firebase project is configured correctly

### Testing Checklist:
- [ ] Student view loads without login
- [ ] Teacher can login successfully
- [ ] Can add lost item with image
- [ ] Can mark items as collected
- [ ] Search and filter work
- [ ] Statistics chart displays
- [ ] Auto-archive works (test with old dates)

