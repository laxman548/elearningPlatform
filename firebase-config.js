// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Replace this with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBD06lNBJnQlu4lFyu4t6ynZ6rpLrmG0Zs",
  authDomain: "ervaring.firebaseapp.com",
  projectId: "ervaring",
  storageBucket: "ervaring.firebasestorage.app",
  messagingSenderId: "165272331277",
  appId: "1:165272331277:web:9f21dfdde0263c5bca2144"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
