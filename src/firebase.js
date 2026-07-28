import { initializeApp } from "firebase/app";

import {
  getAuth,
  browserLocalPersistence,
  setPersistence
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDRiSZI-zQj-uFduDcZOmqDJDsJl-xtv3M",

  authDomain: "meditwin-ai-866b6.firebaseapp.com",

  projectId: "meditwin-ai-866b6",

  storageBucket: "meditwin-ai-866b6.firebasestorage.app",

  messagingSenderId: "1045066217882",

  appId: "1:1045066217882:web:224773b376fa3ceeed2223",

  measurementId: "G-FGVGEWBML8"
};


const app = initializeApp(firebaseConfig);


// Create auth first
export const auth = getAuth(app);


// Then set persistence
setPersistence(
  auth,
  browserLocalPersistence
)
.then(() => {
  console.log("Firebase persistence enabled");
})
.catch((error) => {
  console.log("Persistence error:", error);
});


// Firestore
export const db = getFirestore(app);