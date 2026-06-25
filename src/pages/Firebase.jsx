// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB6IaUN1hCIi13bDSp8Ni5CCfsd2uR00vw",
  authDomain: "auth-02-11-2006.firebaseapp.com",
  projectId: "auth-02-11-2006",
  storageBucket: "auth-02-11-2006.firebasestorage.app",
  messagingSenderId: "364677786634",
  appId: "1:364677786634:web:58c421466277d139f043f3",
  measurementId: "G-Y3B8MDV29H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;
