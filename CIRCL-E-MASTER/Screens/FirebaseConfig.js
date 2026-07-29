// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import firebase from 'firebase/compat/app'
import 'firebase/firestore';
import 'firebase/compat/auth'
import 'firebase/compat/database';
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBPSTGgI6n9zPD5KHHqzpjCUnjMun7rfS8",
  authDomain: "circl-e.firebaseapp.com",
  databaseURL: "https://circl-e-default-rtdb.firebaseio.com",
  projectId: "circl-e",
  storageBucket: "circl-e.firebasestorage.app",
  messagingSenderId: "307212404721",
  appId: "1:307212404721:web:1e21052dd29f44d4e82650",
  measurementId: "G-G9DZENC7FR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const storage = getStorage(app);

export {storage};