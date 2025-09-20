# 🆓 FREE Firebase Setup Guide

## 💰 **Firebase FREE Tier Limits**

### **Firestore Database:**
- ✅ **1 GB** storage
- ✅ **50,000** reads per day
- ✅ **20,000** writes per day
- ✅ **20,000** deletes per day

### **Firebase Storage:**
- ✅ **5 GB** storage space
- ✅ **1 GB** download bandwidth per day
- ✅ **20,000** operations per day

### **Authentication:**
- ✅ **Unlimited** users
- ✅ **Unlimited** logins

**🎯 Perfect for college Lost & Found Portal!**

---

## 🚀 **Step-by-Step FREE Setup**

### **Step 1: Create Firebase Project (FREE)**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Name: `lost-found-portal-apcoer`
4. **Disable Google Analytics** (to save resources)
5. Click "Create project"

### **Step 2: Enable FREE Services**

#### **Authentication (FREE)**
- Go to **Authentication** → **Get started**
- **Sign-in method** → Enable **Email/Password**
- **Save**

#### **Firestore Database (FREE)**
- Go to **Firestore Database** → **Create database**
- **Start in test mode** (we'll add rules later)
- Choose location: **us-central1** (cheapest)
- **Done**

#### **Firebase Storage (FREE)**
- Go to **Storage** → **Get started**
- **Start in test mode**
- Choose location: **us-central1** (cheapest)
- **Done**

### **Step 3: Get FREE Configuration**
1. **Project Settings** (gear icon)
2. **Your apps** → **Web app** icon `</>`
3. **App nickname**: "Lost & Found Portal"
4. **Register app**
5. **Copy the config object**

### **Step 4: Update Your Website**
Replace in `src/firebase/config.js`:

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

### **Step 5: Set FREE-Friendly Security Rules**

#### **Firestore Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all users (FREE)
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

#### **Storage Rules:**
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

### **Step 6: Create Teacher Account (FREE)**
1. **Authentication** → **Users**
2. **Add user**
3. **Email**: `teacher@apcoer.edu`
4. **Password**: `admin123`
5. **Add user**

---

## 💡 **FREE Tier Optimization Tips**

### **Image Optimization:**
- **Compress images** before upload
- **Use JPEG** format (smaller than PNG)
- **Max size**: 1MB per image
- **Auto-resize** in the app (we can add this)

### **Data Management:**
- **Auto-archive** old items (saves storage)
- **Delete** very old items after 1 year
- **Compress** descriptions

### **Usage Monitoring:**
- Check **Firebase Console** → **Usage** tab
- Monitor **Storage** and **Bandwidth** usage
- Set up **alerts** when approaching limits

---

## 🎯 **Expected FREE Usage**

### **For 100 Lost Items:**
- **Images**: ~200MB (well under 5GB limit)
- **Database**: ~1MB (well under 1GB limit)
- **Daily reads**: ~500 (well under 50,000 limit)

### **For 1000 Lost Items:**
- **Images**: ~2GB (well under 5GB limit)
- **Database**: ~10MB (well under 1GB limit)
- **Daily reads**: ~2000 (well under 50,000 limit)

**🎉 You can run this for YEARS on the FREE tier!**

---

## 🚨 **When You Might Need to Upgrade**

### **Upgrade to Blaze Plan ($25/month) when:**
- **Storage**: Over 5GB
- **Bandwidth**: Over 1GB/day
- **Operations**: Over 20,000/day

### **But for college use, FREE tier is perfect!**

---

## ✅ **Testing Checklist**

- [ ] Student view loads (no login)
- [ ] Teacher can login
- [ ] Can add lost item with image
- [ ] Can mark items as collected
- [ ] Search and filter work
- [ ] Statistics display
- [ ] Images upload successfully

**🎯 Total setup time: 15 minutes**
**💰 Cost: $0 (completely FREE!)**

