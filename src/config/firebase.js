import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDTxfZQ1nGkmOLk1yRo-HSQEfiiw6g28mw",
  authDomain: "eventure-8f4d6.firebaseapp.com",
  projectId: "eventure-8f4d6",
  storageBucket: "eventure-8f4d6.firebasestorage.app",
  messagingSenderId: "1090784193703",
  appId: "1:1090784193703:web:7a49d204c27707c6403f82",
  measurementId: "G-D48LCTFT8L",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
