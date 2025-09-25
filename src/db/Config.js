// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB5XWkRSJCCYxDDRRv8xYrElJsROsdRwu0",
  authDomain: "listrace-ce8c0.firebaseapp.com",
  projectId: "listrace-ce8c0",
  storageBucket: "listrace-ce8c0.firebasestorage.app",
  messagingSenderId: "360352441940",
  appId: "1:360352441940:web:15a09b19a4278beeeb6fc1",
  measurementId: "G-9RYXJ2NY9S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// project-360352441940