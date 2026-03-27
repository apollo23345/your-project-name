// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBKbz8Hn-uHeR6x4ecDXC2D38dLEfYswsY",
  authDomain: "my-awesome-react-app-2026.firebaseapp.com",
  databaseURL: "https://my-awesome-react-app-2026-default-rtdb.firebaseio.com",
  projectId: "my-awesome-react-app-2026",
  storageBucket: "my-awesome-react-app-2026.firebasestorage.app",
  messagingSenderId: "630519927261",
  appId: "1:630519927261:web:9ec73e3a138dceb973e634",
  measurementId: "G-HBHBMC92LH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Make sure "export" is at the start of this line!
export const database = getDatabase(app);