import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function SignIn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Email/Password Sign-in
  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      toast.success("Signed in successfully!");
      
      // Check user role and redirect accordingly
      try {
        const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
        const userRoleData = userDoc.exists() ? userDoc.data() : null;
        
        // Add delay for state to sync
        setTimeout(() => {
          if (userRoleData && userRoleData.role === "admin") {
            console.log("Redirecting admin to admin dashboard...");
            navigate("/admin-dashboard");
          } else {
            navigate("/");
          }
        }, 500);
      } catch (error) {
        console.error("Error fetching user role:", error);
        navigate("/");
      }
    } catch (error) {
      toast.error("Invalid credentials");
      console.error(error.message);
    }
  };

  // Google Sign-in
  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user document exists, if not create one with default "user" role
      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          email: user.email,
          name: user.displayName,
          role: "user", // Default role for regular users
          createdAt: new Date().toISOString(),
        });
      }
      
      toast.success("Signed in with Google");
      
      // Check user role and redirect accordingly
      const finalUserDoc = await getDoc(userDocRef);
      const userRoleData = finalUserDoc.exists() ? finalUserDoc.data() : null;
      
      // Add delay for state to sync
      setTimeout(() => {
        if (userRoleData && userRoleData.role === "admin") {
          console.log("Redirecting admin to admin dashboard...");
          navigate("/admin-dashboard");
        } else {
          navigate("/");
        }
      }, 500);
    } catch (error) {
      toast.error("Google sign-in failed");
      console.error(error.message);
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-blue-800">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Sign In</h1>

        {/* Email/Password Sign-in Form */}
        <form className="space-y-4" onSubmit={handleEmailSignIn}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="youremail@email.com"
              required
              className="mt-1 block w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              required
              className="mt-1 block w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember Me + Forgot */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:underline">Forgot Password?</a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Sign In
          </button>
        </form>

        <div className="flex items-center my-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-gray-500 font-medium">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>


        {/* OAuth Buttons */}
        <div className="flex flex-col gap-4 my-4">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 border border-gray-300 hover:border-gray-500 text-black p-3 rounded-lg transition shadow-sm hover:shadow-md font-medium"
          >
            <FcGoogle className="text-xl" />
            Sign in with Google
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don’t have an account?{" "}
          <a href="/sign-up" className="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
