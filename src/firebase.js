// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyC-e9h6ETCXRSSDRIuqPN0OV2VhOedcZqo",
    authDomain: "event-management-system-61fa1.firebaseapp.com",
    projectId: "event-management-system-61fa1",
    storageBucket: "event-management-system-61fa1.firebasestorage.app",
    messagingSenderId: "414484031959",
    appId: "1:414484031959:web:f198180a02939a51a1c392",
    measurementId: "G-TGMHGTBJ0B"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

