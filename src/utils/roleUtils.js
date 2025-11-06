// Utility functions for role-based access control

/**
 * Check if the current user has admin role
 * @param {string} userRole - The user's role from AuthContext
 * @returns {boolean} - True if user is admin
 */
export const isAdmin = (userRole) => {
  return userRole === "admin";
};

/**
 * Check if the current user has user role
 * @param {string} userRole - The user's role from AuthContext
 * @returns {boolean} - True if user has regular user role
 */
export const isUser = (userRole) => {
  return userRole === "user";
};

/**
 * Check if the user is authenticated
 * @param {object} user - The user object from AuthContext
 * @returns {boolean} - True if user is authenticated
 */
export const isAuthenticated = (user) => {
  return user !== null && user !== undefined;
};

/**
 * Check if the user has admin access
 * @param {object} user - The user object from AuthContext
 * @param {string} userRole - The user's role from AuthContext
 * @returns {boolean} - True if user is authenticated and is admin
 */
export const hasAdminAccess = (user, userRole) => {
  return isAuthenticated(user) && isAdmin(userRole);
};

