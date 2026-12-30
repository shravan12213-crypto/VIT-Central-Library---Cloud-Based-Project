// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAlXu-zvOug11W8PHS89e4he_ZUvBNEkls",
    authDomain: "vit-library-cbca3.firebaseapp.com",
    projectId: "vit-library-cbca3",
    storageBucket: "vit-library-cbca3.firebasestorage.app",
    messagingSenderId: "814363847676",
    appId: "1:814363847676:web:27fae9937d3514f2d36079",
    measurementId: "G-D296TQKZ83"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);