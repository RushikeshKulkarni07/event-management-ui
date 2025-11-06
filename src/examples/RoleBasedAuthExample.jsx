// Example: How to use role-based authentication
// This file demonstrates how to use the authentication context and role checking

import { useAuth } from "../context/AuthContext";
import { isAdmin, hasAdminAccess } from "../utils/roleUtils";

function RoleBasedAuthExample() {
  const { user, userRole, loading } = useAuth();

  // Show loading state
  if (loading) {
    return <div>Loading...</div>;
  }

  // Check if user is authenticated
  if (!user) {
    return <div>Please sign in</div>;
  }

  // Check if user is admin
  if (isAdmin(userRole)) {
    return (
      <div>
        <h1>Admin Dashboard</h1>
        <p>Welcome, Admin! You have access to admin features.</p>
      </div>
    );
  }

  // Regular user
  return (
    <div>
      <h1>User Dashboard</h1>
      <p>Welcome, {user.displayName || user.email}!</p>
    </div>
  );
}

// Example 2: Using the utility functions
function ProtectedContent() {
  const { user, userRole } = useAuth();

  return (
    <div>
      {hasAdminAccess(user, userRole) && (
        <button>Admin Only Button</button>
      )}

      {user && (
        <p>This content is available to all signed-in users</p>
      )}
    </div>
  );
}

export default RoleBasedAuthExample;

