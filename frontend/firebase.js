// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "foodvilla-72e23.firebaseapp.com",
  projectId: "foodvilla-72e23",
  storageBucket: "foodvilla-72e23.firebasestorage.app",
  messagingSenderId: "674814877732",
  appId: "1:674814877732:web:3c07ed6d1cb08b118578b1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export {app,auth}