// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA-UVvV8L8A-1zW14RPiudXctTU7ZLL3BU",
  authDomain: "deboa-2b422.firebaseapp.com",
  projectId: "deboa-2b422",
  storageBucket: "deboa-2b422.firebasestorage.app",
  messagingSenderId: "759818493988",
  appId: "1:759818493988:web:b2fab18f3d83976f4038b1",
  measurementId: "G-KBB76H74J7"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db }

// Exporta o auth corretamente
export const auth = getAuth(app);
