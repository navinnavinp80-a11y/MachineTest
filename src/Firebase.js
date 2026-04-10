import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGosyotptGor7o6PFeMprKlQ6CYCeJYnE",
  authDomain: "machinetest-9e042.firebaseapp.com",
  projectId: "machinetest-9e042",
  storageBucket: "machinetest-9e042.firebasestorage.app",
  messagingSenderId: "492544646312",
  appId: "1:492544646312:web:83f1b2c7bf8930fe12369d",
  measurementId: "G-LN7JGCR4WH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);