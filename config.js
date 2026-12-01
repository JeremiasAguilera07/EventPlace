// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvwvhEXan4t-1VkYiJB6XkU4XmYy4O8KA",
  authDomain: "event-place-29c61.firebaseapp.com",
  projectId: "event-place-29c61",
  storageBucket: "event-place-29c61.firebasestorage.app",
  messagingSenderId: "990224434357",
  appId: "1:990224434357:web:8fd01dd7ae41b047d92afc",
  measurementId: "G-M2CSCNE7YT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
