/**************
   this is a page that uses code design: this page allows firebase to be configured once and prevents 
   more configuration and error

********************/
import firebase from 'firebase/compat/app'
import 'firebase/firestore';
import 'firebase/compat/auth'
import 'firebase/compat/database';
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";


//import firebase from 'firebase/app';
//const searchClient = algoliasearch('ZGVYKOZVLW', '15dea6a36dbc2457f06dcc473813946c');

// Initialize Firebase
// Make sure to replace the configuration with your Firebase project's details

const firebaseConfig = {
  apiKey: "AIzaSyBPSTGgI6n9zPD5KHHqzpjCUnjMun7rfS8",
  authDomain: "circl-e.firebaseapp.com",
  databaseURL: "https://circl-e-default-rtdb.firebaseio.com",
  projectId: "circl-e",
  storageBucket: "circl-e.firebasestorage.app",
  messagingSenderId: "307212404721",
  appId: "1:307212404721:web:47a52b62ac4d847ae82650",
  measurementId: "G-YXM3KRSPSK"
};


const app = initializeApp(firebaseConfig);
//const auth = getAuth();

const storage = getStorage(app);

export  {   storage};