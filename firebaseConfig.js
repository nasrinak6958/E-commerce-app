// Import the functions you need from the SDKs you need
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMaF4iQOj0Dw7E7g-3y1oelm129BLABkw",
  authDomain: "ecommerce-app-c98f7.firebaseapp.com",
  projectId: "ecommerce-app-c98f7",
  storageBucket: "ecommerce-app-c98f7.firebasestorage.app",
  messagingSenderId: "8710924813",
  appId: "1:8710924813:web:ade41b7df62b2c53744344",
  measurementId: "G-B2BB1F2CVS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

console.log("Firebase Ready:", auth.name,db.type);

export { auth, db };

