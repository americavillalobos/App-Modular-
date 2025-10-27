// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCNxzl0e65b1teOrhyprvR6Enlaxh5oajI",
  authDomain: "mi-app-modular-ayvr.firebaseapp.com",
  projectId: "mi-app-modular-ayvr",
  storageBucket: "mi-app-modular-ayvr.firebasestorage.app",
  messagingSenderId: "539458502027",
  appId: "1:539458502027:web:7c3b08bd83d8d058c3438e"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
const db = getFirestore(app);

// Exportar db para usarlo en la app
export { db };
