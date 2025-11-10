// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBYnuqNNO2zkSH6r9kFNXLnWMcTWhtM8pk",
  authDomain: "gamify-education-6f91d.firebaseapp.com",
  databaseURL: "https://gamify-education-6f91d-default-rtdb.firebaseio.com",
  projectId: "gamify-education-6f91d",
  storageBucket: "gamify-education-6f91d.firebasestorage.app",
  messagingSenderId: "191898541675",
  appId: "1:191898541675:web:3832ad7d3ba9a008e21b2e",
  measurementId: "G-Q4QN6B67V5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);s