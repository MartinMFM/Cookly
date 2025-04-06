import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyA5e8oS29mId4BQRvRfOekMPRsQ_82_WM0",
    authDomain: "cookly-2e597.firebaseapp.com",
    projectId: "cookly-2e597",
    storageBucket: "cookly-2e597.firebasestorage.app",
    messagingSenderId: "863987964454",
    appId: "1:863987964454:web:65f923baef14611ea2e4e7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };