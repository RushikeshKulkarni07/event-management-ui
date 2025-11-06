# Admin Dashboard Guide

## Overview

The admin dashboard is now fully functional with role-based authentication and complete event management capabilities.

## Features

### 1. Role-Based Access
- Only users with "admin" role can access the dashboard
- Automatic redirect after sign-up/sign-in based on role
- Non-admin users are redirected to home page

### 2. Event Management (CRUD Operations)
- **Add Events**: Create new events with all details
- **Edit Events**: Update existing events
- **Delete Events**: Remove events from the database
- **View Events**: Browse all events in a responsive table

### 3. Form Fields
- **Title**: Event name
- **Description**: Detailed event description
- **Cost**: Event pricing (e.g., "Rs 20,000 onwards")
- **Location**: Event venue
- **Duration**: Event duration (e.g., "4-6 hours")
- **Image URL**: Link to event image

### 4. Responsive Design
- Mobile-friendly layout
- Adaptive table on small screens
- Modern UI with clean design
- Easy-to-use forms

## How to Use

### Signing Up as Admin

1. Go to **Sign Up** page
2. Select **"Administrator"** from the Account Type dropdown
3. Fill in your details:
   - Name
   - Email
   - Password
   - Account Type: Administrator
4. Click **Sign Up**
5. You will be automatically redirected to the Admin Dashboard

### Signing In as Admin

1. Go to **Sign In** page
2. Enter your admin email and password
3. Click **Sign In**
4. You will be automatically redirected to the Admin Dashboard

### Using the Admin Dashboard

#### Adding a New Event

1. Click **"+ Add New Event"** button
2. Fill in all required fields:
   - Title
   - Description
   - Cost (e.g., "Rs 20,000 onwards")
   - Location (e.g., "Delhi NCR")
   - Duration (e.g., "4-6 hours")
   - Image URL (must be a valid URL)
3. Click **"Add Event"** to save
4. The event will appear in the events table

#### Editing an Event

1. Find the event in the events table
2. Click **"Edit"** button on the right
3. The form will populate with existing data
4. Make your changes
5. Click **"Update Event"** to save changes

#### Deleting an Event

1. Find the event in the events table
2. Click **"Delete"** button
3. Confirm the deletion in the popup
4. The event will be removed from the database

#### Logging Out

- Click the **"Logout"** button in the top-right corner
- You will be signed out and redirected to the home page

## Data Storage

Events are stored in Firebase Firestore in a collection called "events" with the following structure:

```javascript
{
  title: "Event Name",
  description: "Event description...",
  cost: "Rs 20,000 onwards",
  location: "Delhi NCR",
  duration: "4-6 hours",
  image: "https://example.com/image.jpg",
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

## Security

- Only users with "admin" role can access `/admin-dashboard`
- Access control is enforced in the component
- Non-admin users attempting to access the dashboard are redirected to home page with an error message

## Responsive Design

The dashboard is fully responsive:
- **Desktop**: Full-width table with all columns visible
- **Tablet**: Optimized layout with adapted columns
- **Mobile**: Stacked layout for better viewing on small screens

## Routes

- **Admin Dashboard**: `/admin-dashboard`
- **Sign Up**: `/sign-up`
- **Sign In**: `/sign-in`

## Troubleshooting

### Can't Access Admin Dashboard

1. Verify you have "admin" role in Firestore
2. Check Firebase Console → Firestore → users collection
3. Look for your user document and verify `role: "admin"`
4. If role is "user", update it to "admin"

### Events Not Showing

1. Check Firebase Console → Firestore → events collection
2. Verify events collection exists
3. Check Firestore rules allow reading events
4. Check browser console for errors

### Can't Add/Edit/Delete Events

1. Verify Firestore security rules allow writes
2. Check browser console for error messages
3. Ensure you're logged in as admin
4. Check Firebase authentication state

## Firestore Security Rules

Add these rules to your Firestore for proper security:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Events collection - admin only
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Future Enhancements

Consider adding:
- Event image upload
- Event categories
- Event status (active/inactive)
- Search and filter functionality
- Pagination for large event lists
- Export events to CSV/JSON

