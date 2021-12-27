import firebase from "firebase";

// Optionally import the services that you want to use
//import {...} from "firebase/auth";
//import {...} from "firebase/database";
//import {...} from "firebase/firestore";
//import {...} from "firebase/functions";
//import {...} from "firebase/storage";

// Initialize Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAbmvaAj0XMWDSPvMwiUP1b7sC1fzlaEtk",
    authDomain: "uriictoss.firebaseapp.com",
    projectId: "uriictoss",
    storageBucket: "uriictoss.appspot.com",
    messagingSenderId: "867650667759",
    appId: "1:867650667759:web:c311f8189e3f314683471a",
    measurementId: "G-XH6JF7VZTN"
};

const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();



