// firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCImDc7Ycc98DGHv0H1HlBVxifq_yquRBE',
  authDomain: 'reactproject-e6a46.firebaseapp.com',
  projectId: 'reactproject-e6a46',
  storageBucket: 'reactproject-e6a46.firebasestorage.app',
  messagingSenderId: '706219688154',
  appId: '1:706219688154:web:aa50dd46abcf46fc1365e3',
  measurementId: 'G-2SQWE9RZ6N',
};

const app = initializeApp(firebaseConfig);

// Serviços que vamos usar no app
export const db = getFirestore(app);
export const auth = getAuth(app);