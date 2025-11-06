# Troubleshooting Guide

## Issue: Not Redirecting to Admin Dashboard

### Changes Made

1. **Fixed AdminDashboard Access Control**
   - Added proper loading check for authentication state
   - Wait for `authLoading` to complete before checking role
   - Better error handling for non-admin users

2. **Fixed Sign In Redirect**
   - Added small delay (100ms) for state synchronization
   - Properly fetches user role from Firestore
   - Redirects to admin dashboard if role is "admin"

3. **Fixed Sign Up Redirect**
   - Added small delay (100ms) for database write to complete
   - Redirects based on selected role
   - Ensures Firestore document is created before redirect

## How to Test

### Step 1: Sign Up as Admin

1. Go to `/sign-up`
2. Select **"Administrator"** from the Account Type dropdown
3. Fill in:
   - Name: Your Name
   - Email: your.email@example.com
   - Password: YourPassword
   - Account Type: **Administrator**
4. Click **Sign Up**
5. You should be redirected to `/admin-dashboard`

### Step 2: Verify in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: `event-management-system-61fa1`
3. Go to **Firestore Database**
4. Check the `users` collection
5. Find your user document
6. Verify it has:
   ```javascript
   {
     email: "your.email@example.com",
     name: "Your Name",
     role: "admin",  // Should be "admin" not "user"
     createdAt: "..."
   }
   ```

### Step 3: Sign In as Admin

1. Logout (or open in incognito)
2. Go to `/sign-in`
3. Enter your admin credentials
4. Click **Sign In**
5. You should be redirected to `/admin-dashboard`

## Common Issues

### Issue: Still Going to Home Page

**Solution:**
1. Check browser console for errors
2. Verify role in Firestore is "admin" not "user"
3. Clear browser cache and try again
4. Check that you're using the correct email

### Issue: "Access denied" Message

**Cause:** User role is "user" instead of "admin"

**Solution:**
1. Go to Firebase Console → Firestore
2. Open `users` collection
3. Find your user document
4. Change `role` from `"user"` to `"admin"`
5. Refresh and try again

### Issue: "Please sign in" Message

**Cause:** Not logged in or session expired

**Solution:**
1. Go to `/sign-in`
2. Sign in with your credentials
3. You'll be automatically redirected

### Issue: Blank Admin Dashboard

**Cause:** No events in Firestore yet

**Solution:**
1. Click "+ Add New Event"
2. Fill in the form
3. Click "Add Event"
4. Event will appear in the table

## Manual Role Update

If you need to manually set a user as admin:

1. Go to Firebase Console
2. Select your project
3. Go to **Firestore Database**
4. Open `users` collection
5. Find the user document by email
6. Click to edit
7. Change the `role` field value from `"user"` to `"admin"`
8. Save

## Firestore Security Rules

Add these rules to allow admin dashboard access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow any authenticated user to read events
    match /events/{eventId} {
      allow read: if request.auth != null;
      // Only allow admins to write events
      allow write: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Allow users to read their own data
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Testing Checklist

- [ ] Can sign up as admin
- [ ] Redirects to admin dashboard after sign up
- [ ] Can see admin dashboard without navbar/footer
- [ ] Can sign in as admin
- [ ] Redirects to admin dashboard after sign in
- [ ] Can add events
- [ ] Can edit events
- [ ] Can delete events
- [ ] Regular user signs in and goes to home page (not admin dashboard)
- [ ] Regular user cannot access `/admin-dashboard`

## Debug Steps

1. Open browser developer tools (F12)
2. Go to Console tab
3. Check for any error messages
4. Try signing up/signing in as admin
5. Look for:
   - "Signed in successfully!" toast
   - Any error messages in console
   - Network requests to Firebase

## Still Not Working?

1. Clear browser cache and cookies
2. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. Check Firebase Console for:
   - User role is "admin"
   - Events collection exists
   - Security rules are correct
4. Try in incognito/private browsing mode
5. Check that you're using the correct URL path `/admin-dashboard`

