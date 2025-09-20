# Lost & Found Portal - Anantrao Pawar College of Engineering & Research

A comprehensive Lost & Found management system built with React, Firebase, and TailwindCSS.

## Features

### For Teachers (Admin)
- 🔐 Secure login with Firebase Authentication
- ➕ Add lost items with detailed information
- 📸 Image upload to Firebase Storage
- ✅ Mark items as collected
- 📊 View monthly statistics with interactive charts
- 🔄 Auto-archive items older than 30 days

### For Students
- 👀 Browse current lost items (no login required)
- 📚 View collected items history
- 🔍 Search and filter items by date
- 📈 View monthly statistics

### Additional Features
- 🎨 Modern UI with TailwindCSS and college branding
- 📱 Responsive design for mobile and desktop
- 🔄 Real-time updates
- 📊 Interactive charts with Chart.js
- 🚀 Deployable on Vercel/Netlify

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Firebase Setup
Follow the detailed guide in `FIREBASE_SETUP.md`:

1. Create Firebase project
2. Enable Authentication, Firestore, and Storage
3. Update `src/firebase/config.js` with your Firebase config
4. Set up security rules
5. Create teacher account

### 3. Start Development Server
```bash
npm start
```

### 4. Deploy
```bash
# For Vercel
npm i -g vercel
vercel

# For Netlify
npm run build
# Upload build folder to Netlify
```

## 📋 Current Status

✅ **Completed Features:**
- Teacher authentication system
- Add lost items with image upload
- Student view (no login required)
- Mark items as collected
- Search and filter functionality
- Monthly statistics with Chart.js
- Auto-archive system (30+ days)
- Modern UI with TailwindCSS
- College branding (blue/white theme)
- Deployment ready

✅ **Firebase Integration:**
- Authentication (Email/Password)
- Firestore database (`lost_items`, `archive_items` collections)
- Firebase Storage for images
- Security rules configured
- Auto-archiving system

## 🔧 Firebase Configuration

Update `src/firebase/config.js` with your Firebase project details:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com", 
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 2. Firestore Security Rules

Add these rules to your Firestore database:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all users
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write access only to authenticated users
    match /lostItems/{itemId} {
      allow write: if request.auth != null;
    }
  }
}
```

### 3. Firebase Storage Rules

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

### 4. Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

### 5. Create Teacher Account

1. Go to Firebase Console > Authentication > Users
2. Add a new user with email/password
3. Use these credentials to login as a teacher

## Deployment

### Vercel Deployment

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Netlify Deployment

1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify
3. Configure environment variables if needed

## Project Structure

```
src/
├── components/          # React components
│   ├── AddItemForm.js   # Form for adding lost items
│   ├── Dashboard.js     # Admin dashboard
│   ├── ItemCard.js      # Individual item display
│   ├── Login.js         # Teacher login
│   ├── Navbar.js        # Navigation bar
│   ├── SearchFilter.js  # Search and filter controls
│   ├── StatsChart.js    # Statistics chart
│   └── StudentView.js    # Student interface
├── firebase/            # Firebase configuration
│   ├── auth.js          # Authentication functions
│   ├── config.js        # Firebase config
│   ├── firestore.js     # Firestore operations
│   └── storage.js       # Storage operations
├── utils/               # Utility functions
│   └── autoArchive.js   # Auto-archiving logic
└── App.js              # Main app component
```

## Usage

### For Teachers
1. Login with your credentials
2. Click "Add Lost Item" to add new items
3. Upload images and provide details
4. Mark items as collected when claimed
5. View statistics and manage items

### For Students
1. Visit the homepage (no login required)
2. Browse current lost items
3. Use search and filters to find items
4. View collected items history
5. Check monthly statistics

## Technologies Used

- **React 18** - Frontend framework
- **Firebase** - Backend services (Auth, Firestore, Storage)
- **TailwindCSS** - Styling
- **Chart.js** - Data visualization
- **React Router** - Navigation
- **Lucide React** - Icons
- **date-fns** - Date manipulation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
"# LFP-Lost-and-Found-Portal" 
