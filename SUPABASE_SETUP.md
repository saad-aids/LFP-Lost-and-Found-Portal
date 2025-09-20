# 🆓 Supabase + Firebase Setup Guide

## 💰 **FREE Tier Benefits**

### **Firebase (Authentication + Database):**
- ✅ **Unlimited** users
- ✅ **1 GB** Firestore storage
- ✅ **50,000** reads per day
- ✅ **20,000** writes per day

### **Supabase (Image Storage):**
- ✅ **1 GB** storage space
- ✅ **2 GB** bandwidth per month
- ✅ **Unlimited** file uploads
- ✅ **Better** image handling

**🎯 Perfect combination for college Lost & Found Portal!**

---

## 🚀 **Step-by-Step Setup**

### **Step 1: Create Supabase Project (FREE)**

1. Go to [Supabase](https://supabase.com/)
2. Click "Start your project"
3. **Sign up** with GitHub/Google
4. Click "New project"
5. **Name**: `lost-found-portal`
6. **Database password**: Choose a strong password
7. **Region**: Choose closest to you
8. Click "Create new project"

### **Step 2: Set Up Supabase Storage**

#### **Create Storage Bucket:**
1. Go to **Storage** in your Supabase dashboard
2. Click "Create a new bucket"
3. **Name**: `lost-items`
4. **Public bucket**: ✅ **Enable** (for public access)
5. Click "Create bucket"

#### **Set Storage Policies:**
1. Go to **Storage** → **Policies**
2. Click "New Policy" for `lost-items` bucket
3. **Policy name**: "Allow public read access"
4. **Policy definition**:
```sql
CREATE POLICY "Allow public read access" ON storage.objects
FOR SELECT USING (bucket_id = 'lost-items');
```
5. Click "Save"

4. **Policy name**: "Allow authenticated uploads"
5. **Policy definition**:
```sql
CREATE POLICY "Allow authenticated uploads" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'lost-items' AND auth.role() = 'authenticated');
```
6. Click "Save"

### **Step 3: Get Supabase Configuration**

1. Go to **Settings** → **API**
2. Copy **Project URL** and **anon public** key
3. Update `src/supabase/config.js`:

```javascript
const supabaseUrl = 'your-supabase-url';
const supabaseKey = 'your-supabase-anon-key';
```

### **Step 4: Set Up Firebase (Authentication + Database)**

Follow the `NO_STORAGE_SETUP.md` guide:
1. Create Firebase project
2. Enable Authentication (Email/Password)
3. Enable Firestore Database
4. **SKIP** Firebase Storage
5. Update `src/firebase/config.js`

### **Step 5: Install Dependencies**

```bash
npm install @supabase/supabase-js
```

### **Step 6: Test the System**

1. **Start the website**: `npm start`
2. **Open**: `http://localhost:3000`
3. **Test features**:
   - Student view (no login)
   - Teacher login
   - Add lost item with image
   - Mark as collected
   - Search and filter

---

## 🎯 **Expected FREE Usage**

### **For 1000 Lost Items with Images:**
- **Firebase Firestore**: ~10MB (well under 1GB limit)
- **Supabase Storage**: ~500MB (well under 1GB limit)
- **Daily reads**: ~2000 (well under 50,000 limit)
- **Bandwidth**: ~100MB/month (well under 2GB limit)

### **For 10,000 Lost Items with Images:**
- **Firebase Firestore**: ~100MB (well under 1GB limit)
- **Supabase Storage**: ~5GB (upgrade needed)
- **Daily reads**: ~5000 (well under 50,000 limit)
- **Bandwidth**: ~1GB/month (well under 2GB limit)

**🎉 You can run this for YEARS on the FREE tier!**

---

## 💡 **Benefits of This Setup**

### **Advantages:**
- ✅ **100% FREE** for small to medium usage
- ✅ **Image uploads** work perfectly
- ✅ **Fast loading** (optimized images)
- ✅ **Reliable** (two separate services)
- ✅ **Scalable** (can upgrade either service independently)

### **Best of Both Worlds:**
- ✅ **Firebase**: Great for authentication and database
- ✅ **Supabase**: Better for file storage
- ✅ **Image optimization**: Automatic compression
- ✅ **Public access**: Images load fast for students

---

## 🚨 **When You Might Need to Upgrade**

### **Supabase Pro ($25/month) when:**
- **Storage**: Over 1GB
- **Bandwidth**: Over 2GB/month

### **Firebase Blaze ($25/month) when:**
- **Database**: Over 1GB
- **Reads**: Over 50,000/day

### **But for college use, FREE tier is perfect!**

---

## ✅ **Testing Checklist**

- [ ] Student view loads (no login)
- [ ] Teacher can login
- [ ] Can add lost item with image upload
- [ ] Images display correctly
- [ ] Can mark items as collected
- [ ] Search and filter work
- [ ] Statistics display
- [ ] Images load fast

**🎯 Total setup time: 20 minutes**
**💰 Cost: $0 (completely FREE!)**

---

## 🔧 **Troubleshooting**

### **Common Issues:**
1. **Image upload fails**: Check Supabase storage policies
2. **Images don't display**: Check bucket is public
3. **Authentication errors**: Check Firebase config
4. **Database errors**: Check Firestore rules

### **Quick Fixes:**
- **Supabase**: Check Storage → Policies
- **Firebase**: Check Firestore → Rules
- **Images**: Check bucket is public and policies are correct
