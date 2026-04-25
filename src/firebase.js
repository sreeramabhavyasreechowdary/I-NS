import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCi4fuUOt6K6mvgQniLU1GfUhXW73ElecA",
  authDomain: "she-builds-c2143.firebaseapp.com",
  projectId: "she-builds-c2143",
  storageBucket: "she-builds-c2143.firebasestorage.app",
  messagingSenderId: "553176474568",
  appId: "1:553176474568:web:57eaefc6e9ed94214f96fd",
  measurementId: "G-6DX1WGYKQJ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;