// ...existing code...
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBM0Ogsr9EPb_f4GHGbF8mkYnQezca4Fds",
  authDomain: "project-shield-8789b.firebaseapp.com",
  projectId: "project-shield-8789b",
  storageBucket: "project-shield-8789b.firebasestorage.app",
  messagingSenderId: "253823211312",
  appId: "1:253823211312:web:a89329cebf64b750685af5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
// ...existing code...