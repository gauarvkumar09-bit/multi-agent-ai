// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mullti-agent-ai.firebaseapp.com",
  projectId: "mullti-agent-ai",
  storageBucket: "mullti-agent-ai.firebasestorage.app",
  messagingSenderId: "277862977774",
  appId: "1:277862977774:web:60b3174c2bba80d729e3ff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();