// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBtxl6cqpDvVbZcM7OBd91pMqjg3UnMes",
  authDomain: "snickers-app.firebaseapp.com",
  projectId: "snickers-app",
  storageBucket: "snickers-app.firebasestorage.app",
  messagingSenderId: "784186225916",
  appId: "1:784186225916:web:861b6993cbb9f66d955379"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };