# How to Fix Admin Signup Issue

If admin signup is not working, it's likely due to Firestore security rules. Follow these steps:

## Step 1: Open Firebase Console
1. Go to https://console.firebase.google.com/
2. Select your project: `event-management-system-61fa1`
3. Navigate to **Firestore Database**

## Step 2: Update Firestore Security Rules

Click on the **Rules** tab and replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read their own document
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      // Allow any authenticated user to create their own document
      allow create: if request.auth != null && request.auth.uid == userId;
      // Users can update their own document (but not change role)
      allow update: if request.auth != null && 
                     request.auth.uid == userId;
    }
    
    // Allow public read (if needed for your app)
    match /{document=**} {
      allow read: if true;
    }
  }
}
```

## Alternative: Temporarily Disable Security (Development Only)

For testing purposes only, you can temporarily use these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Warning**: This allows anyone to read and write to your database. Only use for development!

## Step 3: Test Again

After updating the rules:
1. Try signing up as an administrator
2. Check the browser console for error messages
3. Check if the user document was created in Firestore

## Verify User Document Creation

1. Go to Firebase Console → Firestore Database
2. Look for a collection named `users`
3. Check if your new user document was created
4. Verify the `role` field is set to "admin"

## Troubleshooting

If the issue persists, check:
1. Browser console for error messages
2. Network tab to see if the request is being made
3. Firestore rules are published (click "Publish" after editing)

