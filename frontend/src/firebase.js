import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// Replace with your actual config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyD1CW0Y7suOxJJeAulby4D94GvglqFTb04",
  authDomain: "gut-health-project.firebaseapp.com",
  projectId: "gut-health-project",
  storageBucket: "gut-health-project.firebasestorage.app",
  messagingSenderId: "228696655836",
  appId: "1:228696655836:web:437949e37810d1dd2ab119",
  measurementId: "G-TXF2W4SKGV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
