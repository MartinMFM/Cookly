import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyA5e8oS29mId4BQRvRfOekMPRsQ_82_WM0",
    authDomain: "cookly-2e597.firebaseapp.com",
    projectId: "cookly-2e597",
    storageBucket: "cookly-2e597.firebasestorage.app",
    messagingSenderId: "863987964454",
    appId: "1:863987964454:web:65f923baef14611ea2e4e7"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Obtén los servicios de Firebase
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };