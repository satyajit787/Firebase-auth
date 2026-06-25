// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAl32pkU5MtVGI_fGBJpXzcQCgz7B2pEIo",
  authDomain: "authentication-f47f8.firebaseapp.com",
  projectId: "authentication-f47f8",
  storageBucket: "authentication-f47f8.firebasestorage.app",
  messagingSenderId: "92780793212",
  appId: "1:92780793212:web:11d73b2e5e217449fc28f9",
  measurementId: "G-JRLSE8NT3J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only when running in a browser
let analytics;
try {
  if (typeof window !== "undefined") analytics = getAnalytics(app);
} catch (e) {
  // analytics may fail in non-browser environments — ignore
}

// Export auth for use across the app
export const auth = getAuth(app);
// Export Firestore database instance
export const db = getFirestore(app);
export default app;