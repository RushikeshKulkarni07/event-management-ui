# Admin User Setup Guide

## Role-Based Authentication Setup

This application now supports role-based authentication with two roles:
- **user**: Regular user (default role)
- **admin**: Administrator with elevated privileges

## How to Create an Admin User

There are two methods to create an admin user:

### Method 1: Using Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `event-management-system-61fa1`
3. Navigate to **Firestore Database**
4. Create a new document in the `users` collection with the following structure:

```
Collection: users
Document ID: [the user's Firebase Auth UID]
Fields:
  - email: "admin@example.com" (type: string)
  - name: "Admin User" (type: string)
  - role: "admin" (type: string)
  - createdAt: "2024-01-01T00:00:00.000Z" (type: string)
```

### Method 2: After User Signs Up

1. Have the user sign up normally through the app (they will get "user" role by default)
2. Go to Firebase Console → Firestore Database
3. Find the user document in the `users` collection
4. Update the `role` field from "user" to "admin"

## How to Use Role-Based Authentication

### In Your Components

```jsx
import { useAuth } from "../context/AuthContext";
import { isAdmin, hasAdminAccess } from "../utils/roleUtils";

function MyComponent() {
  const { user, userRole, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  
  // Check if user is admin
  if (isAdmin(userRole)) {
    return <AdminDashboard />;
  }

  // Check if user is authenticated
  if (user) {
    return <UserDashboard />;
  }

  return <LoginPrompt />;
}
```

### Available Utility Functions

Located in `src/utils/roleUtils.js`:
- `isAdmin(userRole)`: Check if user is admin
- `isUser(userRole)`: Check if user has regular user role
- `isAuthenticated(user)`: Check if user is authenticated
- `hasAdminAccess(user, userRole)`: Check if user is authenticated and is admin

### Accessing User Data in Context

The AuthContext provides:
- `user`: The Firebase Auth user object
- `userRole`: The user's role ("user" or "admin")
- `loading`: Loading state for authentication check

## Storage Structure in Firebase

Users are stored in Firestore with the following structure:

```javascript
// Collection: users
// Document ID: [user's Firebase Auth UID]
{
  email: "user@example.com",
  name: "User Name",
  role: "user", // or "admin"
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

## Security Rules (Recommended)

For production, add Firestore security rules to protect user data:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read their own data
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      // Only admins can write/update roles
      allow write: if request.auth != null && 
                     (request.auth.uid == userId && 
                      request.resource.data.role == resource.data.role);
    }
  }
}
```

## Notes

- New users are automatically assigned the "user" role
- To upgrade a user to admin, manually update their document in Firestore
- The authentication context is available throughout the entire app
- Google Sign-In users also get a default "user" role on first sign-in

