import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import {
    createUserWithEmailAndPassword,
    updateProfile,
    signInWithPopup,
    GoogleAuthProvider,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { toast } from "react-hot-toast";

export default function SignUp() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user", // Default role is user
    });
    
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // Handle input field changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle form submission (Email/Password sign-up)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                formData.email,
                formData.password
            );
            
            await updateProfile(userCredential.user, {
                displayName: formData.name,
            });
            
            // Create user document in Firestore with selected role
            await setDoc(doc(db, "users", userCredential.user.uid), {
                email: formData.email,
                name: formData.name,
                role: formData.role, // Use selected role (user or admin)
                createdAt: new Date().toISOString(),
            });
            
            toast.success(`Account created successfully as ${formData.role}!`);
            
            // Wait a bit longer for auth state to update
            setTimeout(() => {
                // Redirect to admin dashboard if admin, else to home
                if (formData.role === "admin") {
                    console.log("Redirecting to admin dashboard...");
                    navigate("/admin-dashboard");
                } else {
                    navigate("/"); // Redirect to home for regular users
                }
            }, 500);
        } catch (error) {
            console.error("Sign up error:", error);
            // Provide more descriptive error messages
            if (error.message.includes("email-already-in-use")) {
                toast.error("Email is already registered. Please sign in instead.");
            } else if (error.message.includes("weak-password")) {
                toast.error("Password is too weak. Please choose a stronger password.");
            } else if (error.message.includes("invalid-email")) {
                toast.error("Invalid email address. Please check your email.");
            } else {
                toast.error(`Sign up failed: ${error.message}`);
            }
        } finally {
            setLoading(false);
        }
    };

    // Google sign-in logic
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
            navigate("/");
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="flex flex-col min-h-screen items-center justify-center bg-blue-800 overflow-auto">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
                <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
                    Create an Account
                </h1>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Your Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            required
                            className="mt-1 block w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Your Email
                        </label>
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
                        <label className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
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

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Account Type
                        </label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                            <option value="user">Regular User</option>
                            <option value="admin">Administrator</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full p-3 rounded-lg transition ${
                            loading 
                                ? "bg-blue-400 cursor-not-allowed" 
                                : "bg-blue-600 hover:bg-blue-700"
                        } text-white`}
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>
                </form>

                <div className="flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500 font-medium">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>


                {/* Google Sign In */}
                <div className="flex flex-col gap-4 my-4">
                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-3 border border-gray-300 hover:border-gray-500 text-black p-3 rounded-lg transition shadow-sm hover:shadow-md font-medium"
                    >
                        <FcGoogle className="text-xl block " />
                        Sign in with Google
                    </button>
                </div>

                {/* Link to Login */}
                <p className="text-sm font-light text-gray-500 text-center">
                    Already have an account?
                    <Link to="/sign-in">
                        <span className="font-medium inline text-[#3b82f6] hover:underline ml-1">
                            Log in
                        </span>
                    </Link>
                </p>
            </div>
        </div>
    );
}
