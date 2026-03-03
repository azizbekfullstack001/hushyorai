import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // Rasm yuklash uchun kerak

const firebaseConfig = {
    apiKey: "AIzaSyCK7MKuUcibnEU3DLkGfoeDoEz_gR4w7e4",
    authDomain: "s2kt21.firebaseapp.com",
    projectId: "s2kt21",
    storageBucket: "s2kt21.firebasestorage.app",
    messagingSenderId: "789243431731",
    appId: "1:789243431731:web:d6575d71888ee6b047cc46"
};

// Firebase-ni ishga tushirish
const app = initializeApp(firebaseConfig);

// Xizmatlarni eksport qilish
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); // Storage-ni mana shu yerda eksport qilamiz

export { RecaptchaVerifier, signInWithPhoneNumber, collection, addDoc };