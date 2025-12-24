// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCSU9EfbiYo0NwxYFmB1ZFWp2PAj_GTJz8",
  authDomain: "ecomerce-51543.firebaseapp.com",
  projectId: "ecomerce-51543",
  storageBucket: "ecomerce-51543.firebasestorage.app",
  messagingSenderId: "426645771294",
  appId: "1:426645771294:web:e6cacf68f5c59692ac4a0f"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Firestore
const db = getFirestore(app);

// Inicializa Storage
const storage = getStorage(app);

// Exporta para usar en otros archivos
export { db, storage };