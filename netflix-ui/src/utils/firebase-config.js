// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAJ21fTZmTYkkJVDfgNRsIwA_nLAiauc0U",
  authDomain: "react-netflix-clone-e37bd.firebaseapp.com",
  projectId: "react-netflix-clone-e37bd",
  storageBucket: "react-netflix-clone-e37bd.appspot.com",
  messagingSenderId: "1049613610788",
  appId: "1:1049613610788:web:1e3bf491263585452e4db1",
  measurementId: "G-XGFMCX2VC8"
};

const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);
