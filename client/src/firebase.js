// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAiYZtZu90XDaVre9umZHHPGiJiNyj6LSI",
  authDomain: "techthreads-4042c.firebaseapp.com",
  projectId: "techthreads-4042c",
  storageBucket: "techthreads-4042c.firebasestorage.app",
  messagingSenderId: "602379996062",
  appId: "1:602379996062:web:3e272bd26f72fab4ae648f",
  measurementId: "G-3S1X04CMYJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);