// app/firebase.ts

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBl9xfuEQlyfn5EwJKAWRE_XdzqrylXJu0",
  authDomain: "railway-project-7d6fc.firebaseapp.com",
  projectId: "railway-project-7d6fc",
  storageBucket: "railway-project-7d6fc.firebasestorage.app",
  messagingSenderId: "360666498442",
  appId: "1:360666498442:web:6f16dda6db883f5e9af473",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);