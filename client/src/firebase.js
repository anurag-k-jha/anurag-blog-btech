
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: 'techthreads-4042c.firebaseapp.com',
  projectId: 'techthreads-4042c',
  storageBucket: 'techthreads-4042c.firebasestorage.app',
  messagingSenderId: '602379996062',
  appId: '1:602379996062:web:3e272bd26f72fab4ae648f',
};

export const app = initializeApp(firebaseConfig);
