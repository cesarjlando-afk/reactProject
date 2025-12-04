// firebaseConfig.ts (versão leve — recomenda para Termux)

import { initializeApp } from "firebase/app";
import {
  getFirestore
} from "firebase/firestore/lite";
import {
  getAuth
} from "firebase/auth"; // auth é leve, pode usar

// 🔥 SUA CONFIGURAÇÃO DO FIREBASE AQUI
const firebaseConfig = {
  apiKey: "SUA_APIKEY",
  authDomain: "SEU_AUTH_DOMAIN",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET",
  messagingSenderId: "SEU_MESSAGING_ID",
  appId: "SEU_APP_ID"
};

// Inicializa o app
const app = initializeApp(firebaseConfig);

// Firestore (versão lite)
export const db = getFirestore(app);

// Auth
export const auth = getAuth(app);
